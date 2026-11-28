import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// True only on devices with a real hover pointer (mouse/trackpad) and when the user
// has not asked for reduced motion. Every cursor-driven effect is gated on this, so
// phones, tablets and reduced-motion users never get them.
export function useFinePointer() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return fine && !reduce
}
