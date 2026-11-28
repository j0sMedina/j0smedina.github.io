import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer } from '../hooks/useFinePointer.js'

const MAX = 6 // px: the pull is meant to be felt, not seen

// Anchor/button that leans a few pixels toward the cursor. Desktop only.
export default function Magnetic({ as = 'a', strength = 0.22, children, ...rest }) {
  const fine = useFinePointer()
  const Tag = motion[as]
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 })
  const clamp = (v) => Math.max(-MAX, Math.min(MAX, v))

  const onMove = (e) => {
    if (!fine) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(clamp((e.clientX - (r.left + r.width / 2)) * strength))
    y.set(clamp((e.clientY - (r.top + r.height / 2)) * strength))
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <Tag style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  )
}
