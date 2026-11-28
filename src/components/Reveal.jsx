import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

// Shared scroll reveals. With reduced motion, every one of them renders in its final state.
const presets = {
  title: { y: 24, duration: 0.65 },
  text: { y: 16, duration: 0.55 },
  image: { y: 32, duration: 0.85 },
}

export const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({ as = 'div', kind = 'text', delay = 0, className, children, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div
  const { y, duration } = presets[kind] ?? presets.text
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Headline revealed through a mask: the text rises out from under its own baseline.
// The observer watches the (unclipped) outer element: an inner element hidden by its own mask
// would never count as "in view".
export function RevealTitle({ as: Tag = 'h2', delay = 0, className = '', children, ...rest }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  return (
    <Tag ref={ref} className={`${className} mask-title`} {...rest}>
      <motion.span
        className="mask-inner"
        initial={reduce ? false : { y: '108%' }}
        animate={{ y: reduce || inView ? 0 : '108%' }}
        transition={{ duration: 0.85, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </Tag>
  )
}

// A 1px line that draws itself when it enters the viewport.
export function RevealLine({ vertical = false, className }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ transformOrigin: vertical ? 'top' : 'left' }}
      initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: vertical ? 0.9 : 0.9, ease: EASE }}
    />
  )
}
