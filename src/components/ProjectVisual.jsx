import { useRef } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useLanguage, useLocalized } from '../hooks/useLanguage.jsx'
import { useFinePointer } from '../hooks/useFinePointer.js'
import { EASE } from './Reveal.jsx'

const base = import.meta.env.BASE_URL

// The frame fades in first, then the screenshot is uncovered inside it from the bottom up.
// Clip-path lives on the inner layer so the frame's shadow is never clipped.
function Shot({ shot, className, ratio, delay = 0, depth }) {
  const { t } = useLanguage()
  const l = useLocalized()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  // Observe the frame, not the clipped media inside it (a fully clipped element never counts as visible).
  const shown = useInView(ref, { once: true, amount: 0.25 }) || reduce
  const alt = l(shot.alt)
  return (
    <motion.figure
      ref={ref}
      className={`shot ${className}`}
      style={{ aspectRatio: ratio, x: depth.x, y: depth.y }}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: shown ? 1 : 0 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {shot.src ? (
        <motion.div
          className="shot-media"
          initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: shown ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }}
          transition={{ duration: 1, delay: delay + 0.15, ease: EASE }}
        >
          <motion.img
            src={`${base}${shot.src}`}
            alt={alt}
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { scale: 1.12 }}
            animate={{ scale: shown ? 1 : 1.12 }}
            transition={{ duration: 1.4, delay: delay + 0.15, ease: EASE }}
          />
        </motion.div>
      ) : (
        <span className="shot-placeholder">
          {alt} · {t.projects.screenshotPending}
        </span>
      )}
    </motion.figure>
  )
}

// One big screenshot, or a main one plus thumbnails when the project has several.
// On desktop the main shot and the thumbnails shift in opposite directions with the
// cursor, a few pixels, which reads as depth.
export default function ProjectVisual({ screenshots }) {
  const fine = useFinePointer()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 22 })
  const sy = useSpring(py, { stiffness: 90, damping: 22 })
  const main = { x: useTransform(sx, [-0.5, 0.5], [-5, 5]), y: useTransform(sy, [-0.5, 0.5], [-4, 4]) }
  const thumb = { x: useTransform(sx, [-0.5, 0.5], [3, -3]), y: useTransform(sy, [-0.5, 0.5], [2, -2]) }

  const [first, ...rest] = screenshots
  if (!first) return null

  const onMove = fine
    ? (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width - 0.5)
        py.set((e.clientY - r.top) / r.height - 0.5)
      }
    : undefined
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className="project-visual" onPointerMove={onMove} onPointerLeave={onLeave}>
      <Shot shot={first} className="shot-main" ratio="16 / 10" depth={main} />
      {rest.length > 0 && (
        <div className="shot-thumbs" style={{ gridTemplateColumns: `repeat(${rest.length}, minmax(0, 1fr))` }}>
          {rest.map((s, i) => (
            <Shot key={i} shot={s} className="shot-thumb" ratio="16 / 10" delay={0.15 + i * 0.12} depth={thumb} />
          ))}
        </div>
      )}
    </div>
  )
}
