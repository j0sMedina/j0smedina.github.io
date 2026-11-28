import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const WORDS = ['React', 'Node.js', 'PostgreSQL', 'TypeScript']
const START = 1700 // ms: after the hero entrance has played
const TYPE = 85
const ERASE = 45
const HOLD = 1500

// A small code-style tag that types the stack once, one word after another, and rests on the
// last one. It never loops (no endless motion) and with reduced motion it just shows the words.
export default function TypedTag() {
  const reduce = useReducedMotion()
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reduce) return undefined
    let timer
    let cancelled = false
    const after = (ms, fn) => {
      timer = setTimeout(() => !cancelled && fn(), ms)
    }
    const typeWord = (w, i, c) => {
      if (c <= w.length) {
        setText(w.slice(0, c))
        after(TYPE, () => typeWord(w, i, c + 1))
      } else if (i === WORDS.length - 1) {
        setDone(true) // rests on the last word
      } else {
        after(HOLD, () => eraseWord(w, i, w.length))
      }
    }
    const eraseWord = (w, i, c) => {
      if (c > 0) {
        setText(w.slice(0, c - 1))
        after(ERASE, () => eraseWord(w, i, c - 1))
      } else {
        typeWord(WORDS[i + 1], i + 1, 1)
      }
    }
    after(START, () => typeWord(WORDS[0], 0, 1))
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [reduce])

  const shown = reduce ? WORDS.join(' · ') : text
  return (
    <p className="hero-tag" aria-label={WORDS.join(', ')}>
      <span aria-hidden="true">
        <span className="hero-tag-prompt">&gt;</span> {shown}
        {!reduce && <span className={`hero-tag-caret${done ? ' is-done' : ''}`} />}
      </span>
    </p>
  )
}
