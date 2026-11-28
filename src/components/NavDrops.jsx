import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useWeather } from '../hooks/useWeather.jsx'

// Beads of water along the lower edge of the nav bar while it rains. Each one swells, holds, and
// then either runs down a few pixels leaving a thin trail, or evaporates in place. Pure CSS
// (transform + opacity); a few per level, none when it is dry, switched off or reduced motion.
const COUNT = [0, 3, 5, 7]
const MAX = 7

function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function NavDrops() {
  const { level } = useWeather()
  const reduce = useReducedMotion()
  const beads = useMemo(() => {
    const r = rng(77)
    return Array.from({ length: MAX }, (_, i) => {
      const dur = 11 + r() * 6
      return {
        x: 12 + (i + r() * 0.7) * (76 / MAX), // spread along the straight part of the bar
        s: 3.5 + r() * 3.5,
        run: 22 + r() * 22,
        dur,
        // each bead starts at a different point of its own cycle (golden-ratio steps), so no two are in step
        dl: -dur * ((i * 0.618 + r() * 0.12) % 1),
        slide: i % 2 === 0,
      }
    })
  }, [])

  if (!level || reduce) return null
  return (
    <span className="nav-drops" aria-hidden="true">
      {beads.slice(0, COUNT[level]).map((b, i) => (
        <i
          key={i}
          className={`bead${b.slide ? ' is-slide' : ''}`}
          style={{
            '--x': `${b.x.toFixed(1)}%`,
            '--s': `${b.s.toFixed(1)}px`,
            '--run': `${b.run.toFixed(0)}px`,
            '--dur': `${b.dur.toFixed(1)}s`,
            '--dl': `${b.dl.toFixed(1)}s`,
          }}
        />
      ))}
    </span>
  )
}
