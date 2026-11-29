import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { useEmailCopy, mailtoHref } from '../hooks/useEmailCopy.js'
import { WEB3FORMS_KEY } from '../data/links.js'
import { lockScroll, unlockScroll } from '../hooks/scrollLock.js'
import { usePrivacyDialog } from './PrivacyDialog.jsx'

const ContactDialogContext = createContext(null)

// Any button on the page can open the message form: const { openContact } = useContactDialog().
export function useContactDialog() {
  const ctx = useContext(ContactDialogContext)
  if (!ctx) throw new Error('useContactDialog must be used inside ContactDialogProvider')
  return ctx
}

export function ContactDialogProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openContact = useCallback(() => setOpen(true), [])
  const closeContact = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ openContact }), [openContact])
  return (
    <ContactDialogContext.Provider value={value}>
      {children}
      <ContactDialog open={open} onClose={closeContact} />
    </ContactDialogContext.Provider>
  )
}

// 'idle' | 'sending' | 'sent' | 'error'
function ContactDialog({ open, onClose }) {
  const { t } = useLanguage()
  const f = t.contact.form
  const ref = useRef(null)
  const titleId = useId()
  const [status, setStatus] = useState('idle')
  const { copied, copy } = useEmailCopy()
  const { openPrivacy } = usePrivacyDialog()

  // The native <dialog> gives the focus trap, Esc to close and an inert page behind it.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    if (open && !dialog.open) {
      setStatus('idle')
      dialog.showModal()
      dialog.querySelector('input[name=name]')?.focus()
      lockScroll()
      return () => {
        unlockScroll()
      }
    }
    if (!open && dialog.open) dialog.close()
    return undefined
  }, [open])

  async function onSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (form.get('botcheck') || form.get('website')) return // a bot filled a hidden field
    const name = String(form.get('name')).trim()
    const email = String(form.get('email')).trim()
    const message = String(form.get('message')).trim()

    // Until the Web3Forms key is set, fall back to the visitor's own mail app.
    if (!WEB3FORMS_KEY) {
      window.location.href = mailtoHref(f.subject, `${message}\n\n${name} <${email}>`)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          botcheck: Boolean(form.get('botcheck')), // lets Web3Forms filter server-side too
          subject: f.subject,
          from_name: name,
          name,
          email,
          message,
        }),
      })
      const json = await res.json()
      setStatus(res.ok && json.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <dialog
      ref={ref}
      className="contact-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose() // click on the dimmed backdrop
      }}
    >
      <div className="cd-card">
        <button type="button" className="cd-close" aria-label={f.close} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <h2 id={titleId} className="cd-title">{f.title}</h2>

        {status === 'sent' ? (
          <div className="cd-sent" role="status">
            <p>{f.sent}</p>
            <button type="button" className="btn btn-outline" onClick={onClose}>{f.close}</button>
          </div>
        ) : (
          <form className="cd-form" onSubmit={onSubmit}>
            <label className="cd-field">
              <span>{f.name}</span>
              <input name="name" type="text" required autoComplete="name" maxLength={80} />
            </label>
            <label className="cd-field">
              <span>{f.email}</span>
              <input name="email" type="email" required autoComplete="email" maxLength={120} />
            </label>
            <label className="cd-field">
              <span>{f.message}</span>
              <textarea name="message" required rows={5} maxLength={2000} />
            </label>
            {/* honeypot: people never see or fill this one */}
            <input className="cd-hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <input className="cd-hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {status === 'error' && (
              <p className="cd-error" role="alert">{f.error}</p>
            )}

            <p className="cd-note">
              {f.note}{' '}
              <button type="button" className="link-underline cd-copy" onClick={openPrivacy}>{f.noteLink}</button>
            </p>

            <div className="cd-actions">
              <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
                {status === 'sending' ? f.sending : f.send}
              </button>
              <button type="button" className="link-underline cd-copy" onClick={copy} aria-live="polite">
                {copied ? f.copied : f.copyEmail}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
