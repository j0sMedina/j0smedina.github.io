import { useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'

const LANGS = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// The panel is 180vw wide with soft edges; its solid core is 115vw, so at -40vw it covers the
// whole viewport. It slides in from the left, the language is swapped while it covers the page,
// and it keeps going out to the right.
const OFF_LEFT = 'translate3d(-180vw,0,0)'
const COVER = 'translate3d(-40vw,0,0)'
const OFF_RIGHT = 'translate3d(100vw,0,0)'
const SLIDE = 'cubic-bezier(0.65, 0, 0.35, 1)'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  const busy = useRef(false)
  const panel = useRef(null)
  const [covering, setCovering] = useState(false)
  // The marker follows the click at once; the page text follows once the panel covers it.
  const [target, setTarget] = useState(null)
  const selected = target ?? lang

  const change = async (code) => {
    if (code === selected || busy.current) return
    setTarget(code)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLang(code)
      setTarget(null)
      return
    }
    busy.current = true
    // Text in the other language changes the page height: remember the section on screen
    // and put it back where it was once the text has swapped.
    const anchor = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.4)?.closest('section, article')
    const anchorTop = anchor?.getBoundingClientRect().top
    flushSync(() => setCovering(true))
    const el = panel.current
    await el.animate([{ transform: OFF_LEFT }, { transform: COVER }], { duration: 230, easing: SLIDE, fill: 'forwards' }).finished
    flushSync(() => setLang(code))
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - anchorTop, behavior: 'instant' })
    await wait(30)
    await el.animate([{ transform: COVER }, { transform: OFF_RIGHT }], { duration: 290, easing: SLIDE, fill: 'forwards' }).finished
    setCovering(false)
    setTarget(null)
    busy.current = false
  }

  return (
    <>
      <div className="lang-switch" role="group" aria-label={t.langLabel}>
        {/* the brass marker slides between the two options (CSS transform, see .lang-thumb) */}
        <span
          className="lang-thumb"
          aria-hidden="true"
          style={{ transform: selected === 'en' ? 'translateX(calc(100% + 8px))' : 'translateX(0)' }}
        />
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={selected === l.code}
            aria-label={l.name}
            onClick={() => change(l.code)}
          >
            <span className="lang-label">{l.label}</span>
          </button>
        ))}
      </div>
      {covering &&
        createPortal(
          <div className="lang-veil" aria-hidden="true">
            <div ref={panel} className="lang-veil-panel" />
          </div>,
          document.body,
        )}
    </>
  )
}
