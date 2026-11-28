import { useEffect, useRef } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useFinePointer } from '../hooks/useFinePointer.js'
import { EASE } from './Reveal.jsx'

// Decorative olive-like sprigs that bleed off the page edges, drawn in the same matte gold as
// the emblem. They are generated from a few bezier curves (stem + leaves + twigs), so they stay
// light as SVG and no two variants are identical. Purely ornamental: aria-hidden, no pointer events.
//
// Performance: every part (the main stem, each twig) is ONE static SVG, drawn once. What moves is
// plain HTML wrappers around those SVGs (transform only), which the browser animates on the
// compositor without repainting any drawing. Wind = CSS animation on the wrappers (see .sway-* in
// global.css), cursor push = a spring that sets a rotation on the inner wrappers. Wrappers nest, so
// a twig follows its stem. Never animated with reduced motion, and the wind only blows near the viewport.

const f = (n) => Math.round(n * 10) / 10
const rad = (d) => (d * Math.PI) / 180
const jit = (i, seed) => ((i * 37 + seed * 91) % 17) / 17 // deterministic 0..1

const pt = (p, t) => {
  const u = 1 - t
  return [0, 1].map((k) => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k])
}
const ang = (p, t) => {
  const u = 1 - t
  const d = [0, 1].map(
    (k) => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]),
  )
  return (Math.atan2(d[1], d[0]) * 180) / Math.PI
}
// Lanceolate leaf, slightly asymmetric and curved, pointing along +x.
const leafPath = (L, W) =>
  `M0 0C${f(L * 0.18)} ${f(-W * 1.05)} ${f(L * 0.62)} ${f(-W * 0.95)} ${f(L)} ${f(-W * 0.12)}C${f(L * 0.66)} ${f(W * 0.62)} ${f(L * 0.22)} ${f(W * 0.95)} 0 0Z`

function makePart(p, count, scale, seed) {
  const stem = `M${f(p[0][0])} ${f(p[0][1])}C${p.slice(1).map((q) => `${f(q[0])} ${f(q[1])}`).join(' ')}`
  const leaves = []
  for (let i = 0; i <= count; i++) {
    const t = i === count ? 1 : 0.16 + (0.8 * i) / count
    const [x, y] = pt(p, t)
    const base = ang(p, t)
    const side = i % 2 ? 1 : -1
    const a = i === count ? base : base + side * (32 + jit(i, seed) * 16)
    const L = scale * (56 - 24 * t) * (0.9 + jit(i + 3, seed) * 0.25)
    leaves.push({ d: leafPath(L, L * 0.3), x: f(x), y: f(y), a: f(a), o: f(0.6 + jit(i + 7, seed) * 0.4), L })
  }
  const center = [
    leaves.reduce((s, l) => s + l.x, 0) / leaves.length,
    leaves.reduce((s, l) => s + l.y, 0) / leaves.length,
  ]
  const last = leaves[leaves.length - 1]
  const tip = [f(last.x + Math.cos(rad(last.a)) * last.L), f(last.y + Math.sin(rad(last.a)) * last.L)]
  return { stem, leaves, origin: [f(p[0][0]), f(p[0][1])], center, tip, end: p[3] }
}

function build(cfg) {
  const main = makePart(cfg.main, cfg.leaves, 1, cfg.seed)
  const twigs = cfg.twigs.map((tw, k) => {
    const s = pt(cfg.main, tw.t)
    const dir = ang(cfg.main, tw.t) + tw.side * 42
    const c = (len, a) => [Math.cos(rad(a)) * len, Math.sin(rad(a)) * len]
    const [ex, ey] = c(tw.len, dir)
    const [c1x, c1y] = c(tw.len * 0.35, dir)
    const [c2x, c2y] = c(tw.len * 0.3, dir - tw.side * 20)
    const e = [s[0] + ex, s[1] + ey]
    return makePart([s, [s[0] + c1x, s[1] + c1y], [e[0] - c2x, e[1] - c2y], e], 4, 0.7, cfg.seed + k + 1)
  })
  return { main, twigs }
}

// viewBox is 360 x 700; every branch grows from the bottom edge upward.
const VARIANTS = {
  a: build({
    seed: 1,
    leaves: 12,
    main: [[40, 700], [150, 520], [70, 330], [230, 30]],
    twigs: [{ t: 0.38, side: 1, len: 150 }, { t: 0.66, side: -1, len: 120 }],
  }),
  b: build({
    seed: 4,
    leaves: 11,
    main: [[320, 700], [220, 540], [300, 330], [130, 40]],
    twigs: [{ t: 0.34, side: -1, len: 140 }, { t: 0.6, side: 1, len: 110 }],
  }),
  c: build({
    seed: 7,
    leaves: 10,
    main: [[60, 700], [10, 480], [170, 360], [120, 60]],
    twigs: [{ t: 0.45, side: 1, len: 130 }],
  }),
}

// A static drawing of one part, on the same 360 x 700 canvas as the others so they stack exactly.
function PartSvg({ part, strength }) {
  return (
    <svg className="foliage-part" viewBox="0 0 360 700" aria-hidden="true" focusable="false">
      <g opacity={strength} fill="currentColor">
        <path d={part.stem} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        {part.leaves.map((l, i) => (
          <path key={i} d={l.d} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`} fillOpacity={l.o} />
        ))}
      </g>
    </svg>
  )
}

// A drop that gathers at the tip of the last leaf and falls; only visible while it rains (rain.css).
function Drip({ part, idx }) {
  return (
    <span
      className="drip"
      aria-hidden="true"
      style={{
        left: `${((part.tip[0] / 360) * 100).toFixed(2)}%`,
        top: `${((part.tip[1] / 700) * 100).toFixed(2)}%`,
        animationDuration: `${5.2 + idx * 1.9}s`,
        animationDelay: `${-idx * 2.4}s`,
      }}
    />
  )
}

// transform-origin of a wrapper = the base of its stem, as a percentage of the 360 x 700 canvas
const origin = (o) => ({
  transformOrigin: `${((o[0] / 360) * 100).toFixed(2)}% ${((o[1] / 700) * 100).toFixed(2)}%`,
})

const RADIUS = 260 // px: how close the cursor has to get to disturb a sprig
const PUSH = [11, 20] // max degrees for the whole sprig / for a twig

// Rotates its children around the stem base by an underdamped spring that follows `target`, so a
// pushed sprig swings back with a small wobble. The wind animation lives on the wrapper around this one.
function SwayGroup({ target, base, children }) {
  const ref = useRef(null)
  const spring = useSpring(target, { stiffness: 110, damping: 7, mass: 0.9 })
  useMotionValueEvent(spring, 'change', (v) => {
    if (ref.current) ref.current.style.transform = `rotate(${v.toFixed(2)}deg)`
  })
  return (
    <div ref={ref} className="sway-cursor" style={origin(base)}>
      {children}
    </div>
  )
}

export default function Foliage({
  variant = 'a',
  flip = false,
  tilt = 0,
  height = 520,
  strength = 0.2,
  ivory = false,
  hideOnMobile = false,
  phase = 0, // seconds: shifts the wind so sprigs never sway in unison
  pos,
}) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const onScreen = useInView(ref, { margin: '100px' }) // the wind only blows while the sprig is near the viewport
  const { main, twigs } = VARIANTS[variant]
  const droopDir = Math.sign(main.end[0] - main.origin[0]) * (flip ? -1 : 1)
  const fine = useFinePointer()
  const t0 = useMotionValue(0)
  const t1 = useMotionValue(0)
  const t2 = useMotionValue(0)

  // The cursor pushes the sprig away (desktop only): each group leans away from the pointer in
  // proportion to how close it is. Work happens only while the pointer moves or the page scrolls.
  useEffect(() => {
    const targets = [t0, t1, t2]
    const svg = ref.current
    if (!fine || !onScreen || !svg) {
      targets.forEach((t) => t.set(0))
      return undefined
    }
    const groups = [main, ...twigs]
    let px = null
    let py = null
    let raf = 0
    const update = () => {
      raf = 0
      if (px === null) return
      const r = svg.getBoundingClientRect()
      groups.forEach((g, i) => {
        const gx = flip ? 360 - g.center[0] : g.center[0]
        const dx = px - (r.left + (gx / 360) * r.width)
        const dy = py - (r.top + (g.center[1] / 700) * r.height)
        const s = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS) ** 2
        const side = -Math.max(-1, Math.min(1, dx / 80)) * (flip ? -1 : 1) // away from the pointer
        targets[i].set(side * s * PUSH[i === 0 ? 0 : 1])
      })
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const move = (e) => {
      px = e.clientX
      py = e.clientY
      schedule()
    }
    const leave = () => {
      px = null
      targets.forEach((t) => t.set(0))
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', schedule)
      document.documentElement.removeEventListener('pointerleave', leave)
      if (raf) cancelAnimationFrame(raf)
      targets.forEach((t) => t.set(0))
    }
  }, [fine, onScreen, flip, main, twigs, t0, t1, t2])

  // Slow sway while the section scrolls past: a few pixels and a couple of degrees.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 26, reduce ? 0 : -26])
  const rotate = useTransform(scrollYProgress, [0, 1], [tilt - (reduce ? 0 : 3), tilt + (reduce ? 0 : 3)])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`foliage${ivory ? ' on-ivory' : ''}${hideOnMobile ? ' hide-mobile' : ''}${onScreen ? ' is-windy' : ''}`}
      style={{ ...pos, '--h': `${height}px`, '--sd': `${-phase}s`, '--dd': droopDir, '--s': strength, y, rotate }}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.8, ease: EASE }}
    >
      <div className="foliage-flip" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
        <div className="sway sway-main" style={origin(main.origin)}>
          <SwayGroup target={t0} base={main.origin}>
            <PartSvg part={main} strength={strength} />
            <Drip part={main} idx={0} />
            {twigs.map((tw, k) => (
              <div key={k} className={`sway sway-twig-${k % 2}`} style={origin(tw.origin)}>
                <SwayGroup target={k === 0 ? t1 : t2} base={tw.origin}>
                  <PartSvg part={tw} strength={strength} />
                  <Drip part={tw} idx={k + 1} />
                </SwayGroup>
              </div>
            ))}
          </SwayGroup>
        </div>
      </div>
    </motion.div>
  )
}
