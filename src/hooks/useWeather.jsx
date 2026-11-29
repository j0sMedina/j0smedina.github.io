import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Current weather in Sarapiquí from Open-Meteo (free, no API key, works from the browser, so the
// site stays static). The coordinates are fixed: nothing about the visitor is sent except the
// request itself. The answer is cached for 30 minutes and, if anything fails, the site simply
// shows no weather and no rain.
const URL_API =
  'https://api.open-meteo.com/v1/forecast?latitude=10.4667&longitude=-84.0167&current=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m&timezone=America%2FCosta_Rica'
const CACHE_KEY = 'j0smedina-weather-v2'
const RAIN_KEY = 'j0smedina-rain' // 'off' when the visitor turned the weather effects (rain and wind) off
const TTL = 30 * 60 * 1000

// WMO weather code (+ precipitation in mm) → what to say and how hard it rains (0 = dry … 3 = heavy)
function classify(code, precip = 0) {
  let kind = 'clear'
  let level = 0
  if (code === 0) kind = 'clear'
  else if (code <= 2) kind = 'partly'
  else if (code === 3) kind = 'overcast'
  else if (code === 45 || code === 48) kind = 'fog'
  else if (code >= 51 && code <= 57) {
    kind = 'drizzle'
    level = 1
  } else if (code >= 61 && code <= 67) {
    kind = 'rain'
    level = code >= 65 ? 3 : 2
  } else if (code >= 80 && code <= 82) {
    kind = 'showers'
    level = code === 82 ? 3 : 2
  } else if (code >= 95) {
    kind = 'storm'
    level = 3
  }
  if (precip >= 4) level = Math.max(level, 3)
  else if (level === 0 && precip >= 0.2) {
    kind = 'drizzle'
    level = 1
  }
  return { kind, level }
}

// Wind: sustained wind in Sarapiquí rarely passes ~12 km/h, so gusts count too. 0 = calm … 3 = very windy.
function windLevel(speed = 0, gusts = 0) {
  const effective = Math.max(speed, gusts * 0.6)
  if (effective >= 38) return 3
  if (effective >= 24) return 2
  if (effective >= 14) return 1
  return 0
}

// For testing the effects without waiting for the weather: ?clima=despejado | llovizna | lluvia | aguacero
// and, on top of any of them (or alone), ?viento=1 | 2 | 3
// (the temperatures are made-up values, only so the hero line looks complete while testing)
const OVERRIDES = {
  despejado: { kind: 'clear', level: 0, temp: 29 },
  llovizna: { kind: 'drizzle', level: 1, temp: 24 },
  lluvia: { kind: 'rain', level: 2, temp: 23 },
  aguacero: { kind: 'showers', level: 3, temp: 22 },
}

const WeatherContext = createContext({ weather: null, rainOn: true, toggleRain: () => {}, level: 0, wind: 0 })

// What is already known without asking the network: the test override or a fresh cache entry.
function readKnownWeather() {
  const q = new URLSearchParams(window.location.search)
  const forced = OVERRIDES[q.get('clima')]
  const forcedWind = Math.min(3, Math.max(0, parseInt(q.get('viento') ?? '', 10) || 0))
  if (forced || forcedWind) return { ...(forced ?? { kind: 'clear', level: 0, temp: 27 }), wind: forcedWind }
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
    if (cached && Date.now() - cached.t < TTL) return cached.data
  } catch {
    /* unreadable cache: ask the network */
  }
  return null
}

export function WeatherProvider({ children }) {
  const [known] = useState(readKnownWeather)
  const [weather, setWeather] = useState(known)
  const [rainOn, setRainOn] = useState(() => localStorage.getItem(RAIN_KEY) !== 'off')

  useEffect(() => {
    if (known) return undefined
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 5000)
    fetch(URL_API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        const c = j.current
        const data = {
          ...classify(c.weather_code, c.precipitation),
          wind: windLevel(c.wind_speed_10m, c.wind_gusts_10m),
          temp: Math.round(c.temperature_2m),
        }
        setWeather(data)
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }))
        } catch {
          /* storage full or blocked: not needed */
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer))
    return () => {
      clearTimeout(timer)
      ctrl.abort()
    }
  }, [known])

  const toggleRain = useCallback(() => {
    setRainOn((on) => {
      localStorage.setItem(RAIN_KEY, on ? 'off' : 'on')
      return !on
    })
  }, [])

  // The rest of the page reads the rain level from <html data-rain="1|2|3"> (see rain.css), so the
  // atmosphere (dimmer light, mist, wetter foliage) follows the same switch as the rain itself.
  // Wind works the same way through <html data-wind="1|2|3">. One switch (rainOn) covers both.
  const level = rainOn && weather ? weather.level : 0
  const wind = rainOn && weather ? weather.wind ?? 0 : 0
  useEffect(() => {
    const el = document.documentElement
    if (level > 0) el.dataset.rain = String(level)
    else delete el.dataset.rain
    if (wind > 0) el.dataset.wind = String(wind)
    else delete el.dataset.wind
    return () => {
      delete el.dataset.rain
      delete el.dataset.wind
    }
  }, [level, wind])

  const value = useMemo(
    () => ({ weather, rainOn, toggleRain, level, wind }),
    [weather, rainOn, toggleRain, level, wind],
  )
  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
}

export function useWeather() {
  return useContext(WeatherContext)
}
