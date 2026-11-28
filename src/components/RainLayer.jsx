import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useWeather } from '../hooks/useWeather.jsx'

// Rain over the whole page while it rains in Sarapiquí: thin gold-light streaks that fall in a
// slight diagonal. Pure CSS, no canvas.
//
// Performance: instead of one element per drop (dozens of compositor layers), each "sheet" is ONE
// element whose background is a small seamless SVG tile of streaks. The sheet slides by exactly one
// tile per loop (a pure transform animation, so the browser's compositor does it for free).
// The tile is as wide as 0.2 x its height, the slope of the rain, so the loop has no visible seam.
// A few separate ripples sit near the bottom.
const SLOPE = 0.2
// [tile height, streaks per tile, speed px/s, base alpha, seed] for each sheet, per rain level.
// The counts keep roughly the same number of streaks on a desktop screen as before (16 / 30 / 48).
const SHEETS = [
  [],
  [[1200, 2, 850, 0.3, 11], [1400, 2, 700, 0.22, 23]],
  [[1200, 3, 850, 0.32, 11], [1400, 3, 700, 0.22, 23], [1000, 1, 1000, 0.36, 37]],
  [[1200, 4, 900, 0.34, 11], [1400, 4, 760, 0.24, 23], [1000, 3, 1050, 0.38, 37]],
]
const SPEED = [1, 1.2, 1, 0.85] // duration multiplier per level (lower = faster)
const ALPHA = [1, 0.85, 1, 1.12]
const RIPPLES = [0, 5, 8, 12]

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// One seamless tile of `n` streaks as a data-URI SVG. Streaks stay clear of the tile edges so
// none is cut where the tile repeats.
function tile(h, n, alpha, seed) {
  const w = Math.round(h * SLOPE)
  const r = rng(seed)
  const streaks = []
  for (let i = 0; i < n; i++) {
    const len = 30 + r() * 26
    const x = 16 + r() * (w - 32 - len * SLOPE)
    const y = len + 8 + r() * (h - len * 2 - 16)
    const a = (alpha * (0.6 + r() * 0.6)).toFixed(2)
    streaks.push(
      `<rect x='${x.toFixed(1)}' y='${(y - len).toFixed(1)}' width='1.3' height='${len.toFixed(0)}' fill='url(#g)' opacity='${a}' transform='rotate(-11 ${x.toFixed(1)} ${y.toFixed(1)})'/>`,
    )
  }
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#d4a95c' stop-opacity='0'/><stop offset='1' stop-color='#d4a95c'/></linearGradient></defs>` +
    streaks.join('') +
    `</svg>`
  return { w, h, uri: `url("data:image/svg+xml,${encodeURIComponent(svg)}")` }
}

export default function RainLayer() {
  const { level } = useWeather()
  const reduce = useReducedMotion()

  const sheets = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 768 // half the rain on phones
    return SHEETS[level].map(([h, n, pxs, alpha, seed]) => {
      const t = tile(h, small ? Math.max(1, Math.round(n / 2)) : n, alpha, seed)
      return { ...t, d: h / pxs }
    })
  }, [level])

  const ripples = useMemo(() => {
    const r = rng(20261128)
    return Array.from({ length: 12 }, () => ({ x: 6 + r() * 88, y: 58 + r() * 36, d: 1.7 + r() * 1.1, dl: -r() * 2.5, a: 0.5 + r() * 0.4 }))
  }, [])

  if (!level || reduce) return null
  return (
    <div className="rain" aria-hidden="true" style={{ '--speed': SPEED[level], '--aa': ALPHA[level] }}>
      {sheets.map((s, i) => (
        <div
          key={`${level}-${i}`}
          className="rain-sheet"
          style={{ '--tw': `${s.w}px`, '--th': `${s.h}px`, '--d': `${s.d.toFixed(2)}s`, backgroundImage: s.uri, backgroundSize: `${s.w}px ${s.h}px` }}
        />
      ))}
      {ripples.slice(0, RIPPLES[level]).map((p, i) => (
        <i
          key={i}
          className="rain-ripple"
          style={{ '--x': `${p.x.toFixed(1)}%`, '--y': `${p.y.toFixed(1)}vh`, '--d': `${p.d.toFixed(2)}s`, '--dl': `${p.dl.toFixed(2)}s`, '--a': p.a.toFixed(2) }}
        />
      ))}
    </div>
  )
}
