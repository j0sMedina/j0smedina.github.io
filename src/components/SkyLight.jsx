import { useEffect } from 'react'

// Day or night by the clock in Sarapiquí (Costa Rica has no daylight saving, and near the equator
// sunrise and sunset move by less than half an hour over the year), so no network is needed.
// The result goes to <html data-light="day|night">; light.css does the rest.
const DAY_FROM = 5 * 60 + 30 // 05:30
const DAY_TO = 17 * 60 + 45 // 17:45

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Costa_Rica',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
})

function currentLight() {
  // For testing: ?luz=dia | noche
  const forced = new URLSearchParams(window.location.search).get('luz')
  if (forced === 'dia') return 'day'
  if (forced === 'noche') return 'night'
  const parts = Object.fromEntries(clock.formatToParts(new Date()).map((p) => [p.type, p.value]))
  const minutes = Number(parts.hour) * 60 + Number(parts.minute)
  return minutes >= DAY_FROM && minutes < DAY_TO ? 'day' : 'night'
}

export default function SkyLight() {
  useEffect(() => {
    const el = document.documentElement
    const apply = () => {
      el.dataset.light = currentLight()
    }
    apply()
    const timer = setInterval(apply, 60 * 1000)
    return () => {
      clearInterval(timer)
      delete el.dataset.light
    }
  }, [])

  return (
    <div className="sky-light" aria-hidden="true">
      <div className="sky-day" />
      <div className="sky-night" />
    </div>
  )
}
