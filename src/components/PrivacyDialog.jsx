import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { lockScroll, unlockScroll } from '../hooks/scrollLock.js'

const PrivacyDialogContext = createContext(null)

// Any link can open the privacy notice: const { openPrivacy } = usePrivacyDialog().
export function usePrivacyDialog() {
  const ctx = useContext(PrivacyDialogContext)
  if (!ctx) throw new Error('usePrivacyDialog must be used inside PrivacyDialogProvider')
  return ctx
}

export function PrivacyDialogProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openPrivacy = useCallback(() => setOpen(true), [])
  const closePrivacy = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ openPrivacy }), [openPrivacy])
  return (
    <PrivacyDialogContext.Provider value={value}>
      {children}
      <PrivacyDialog open={open} onClose={closePrivacy} />
    </PrivacyDialogContext.Provider>
  )
}

function PrivacyDialog({ open, onClose }) {
  const { t } = useLanguage()
  const p = t.privacy
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    if (open && !dialog.open) {
      dialog.showModal()
      lockScroll()
      dialog.scrollTop = 0
      return () => {
        unlockScroll()
      }
    }
    if (!open && dialog.open) dialog.close()
    return undefined
  }, [open])

  return (
    <dialog
      ref={ref}
      className="contact-dialog privacy-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="cd-card">
        <button type="button" className="cd-close" aria-label={p.close} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <h2 id={titleId} className="cd-title">{p.title}</h2>
        <div className="pd-body">
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h3>{s.heading}</h3>
              <p>{s.text}</p>
            </section>
          ))}
          <p className="pd-updated">{p.updated}</p>
        </div>
      </div>
    </dialog>
  )
}
