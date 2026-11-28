import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useWeather } from '../hooks/useWeather.jsx'

// Gusts of wind drawn the way weather icons draw them: long curved strokes that end in a little
// curl. Each one is traced, drifts across the page and is erased again. A handful per level, in
// the same gold-light as the rain, and none when the day is calm, the effects are off or the
// visitor prefers reduced motion. (Foliage sways harder through html[data-wind], see rain.css.)
// Deliberately minimal and only on dry days: when it rains the leaves just move more.
const COUNT = [0, 1, 2, 3]
const SPEED = [1, 1.1, 1, 0.9] // duration multiplier per wind level
const ALPHA = [1, 0.85, 0.95, 1]
const MAX = 3

// Three gust shapes on a 200 x 56 canvas.
const SHAPES = [
  ['M4 34 C 50 34, 84 30, 120 30 S 176 28, 184 18 C 190 10, 180 3, 171 7 C 163 11, 167 22, 177 20'],
  [
    'M24 18 C 64 18, 94 14, 122 14 S 156 12, 160 7 C 163 3, 156 1, 152 5',
    'M4 42 C 54 42, 100 40, 140 38 S 188 38, 194 30 C 198 24, 190 19, 184 23 C 179 27, 183 35, 191 34',
  ],
  ['M6 30 C 40 30, 64 27, 90 27 S 126 26, 130 20 C 133 15, 126 12, 121 16'],
]

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function WindLayer() {
  const { wind, level } = useWeather()
  const reduce = useReducedMotion()
  const gusts = useMemo(() => {
    const r = rng(1128)
    return Array.from({ length: MAX }, (_, i) => {
      const d = 9 + r() * 5
      return {
        shape: i % SHAPES.length,
        y: 12 + ((i * 0.618 + r() * 0.2) % 1) * 74, // vh, spread so two gusts never share a lane
        w: 110 + r() * 80,
        dy: (r() - 0.5) * 60,
        d,
        dl: -d * ((i * 0.37 + r() * 0.15) % 1),
        a: 0.2 + r() * 0.12,
      }
    })
  }, [])

  if (!wind || level > 0 || reduce) return null
  return (
    <div className="wind-layer" aria-hidden="true" style={{ '--speed': SPEED[wind], '--aa': ALPHA[wind] }}>
      {gusts.slice(0, COUNT[wind]).map((g, i) => (
        <svg
          key={i}
          className="gust"
          viewBox="0 0 200 56"
          focusable="false"
          style={{
            '--y': `${g.y.toFixed(1)}vh`,
            '--w': `${g.w.toFixed(0)}px`,
            '--dy': `${g.dy.toFixed(0)}px`,
            '--d': `${g.d.toFixed(1)}s`,
            '--dl': `${g.dl.toFixed(1)}s`,
            '--a': g.a.toFixed(2),
          }}
        >
          {SHAPES[g.shape].map((d) => (
            <path key={d} d={d} pathLength="1" />
          ))}
        </svg>
      ))}
    </div>
  )
}
