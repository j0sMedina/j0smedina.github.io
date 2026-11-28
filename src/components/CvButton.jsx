import { useLanguage } from '../hooks/useLanguage.jsx'
import { cv, cvFileName } from '../data/cv.js'
import Magnetic from './Magnetic.jsx'

const base = import.meta.env.BASE_URL

function DownloadIcon() {
  return (
    <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
    </svg>
  )
}

// Shared CV button. While data/cv.js has no file it renders disabled and downloads nothing.
export default function CvButton({ className = 'btn btn-outline' }) {
  const { t, lang } = useLanguage()
  const href = cv[lang]
  if (href) {
    return (
      <Magnetic className={className} href={`${base}${href}`} download={cvFileName[lang]}>
        <DownloadIcon />
        {t.contact.cvDownload}
      </Magnetic>
    )
  }
  return (
    <button type="button" className="btn btn-outline" disabled title={t.contact.cvSoon}>
      <DownloadIcon />
      {t.contact.cvDownload}
    </button>
  )
}
