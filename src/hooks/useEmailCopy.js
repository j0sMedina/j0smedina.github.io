import { useCallback, useEffect, useRef, useState } from 'react'

// The address is assembled on click so it never sits whole in the HTML for scrapers.
const EMAIL_PARTS = ['jos.mathiasmg', 'gmail.com']

// Click handler for every "email" button: copies the address (not everyone has a mail app set
// up) and also tries to open the mail client. `copied` is true for a moment afterwards.
export function useEmailCopy() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const open = useCallback((e) => {
    e.preventDefault()
    const address = EMAIL_PARTS.join('@')
    navigator.clipboard?.writeText(address).then(() => {
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2500)
    }, () => {})
    window.location.href = `mailto:${address}`
  }, [])

  return { copied, open }
}
