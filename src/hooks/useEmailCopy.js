import { useCallback, useEffect, useRef, useState } from 'react'

// The address is assembled on demand so it never sits whole in the HTML for scrapers.
const EMAIL_PARTS = ['jos.mathiasmg', 'gmail.com']
const address = () => EMAIL_PARTS.join('@')

// A mailto: link with the subject and body filled in, for when the form cannot send.
export function mailtoHref(subject, body) {
  return `mailto:${address()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Copies the address to the clipboard; `copied` is true for a moment afterwards.
export function useEmailCopy() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(() => {
    navigator.clipboard?.writeText(address()).then(() => {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2500)
    }, () => {})
  }, [])

  return { copied, copy }
}
