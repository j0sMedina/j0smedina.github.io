import { useLanguage } from '../hooks/useLanguage.jsx'
import { usePrivacyDialog } from './PrivacyDialog.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  const { openPrivacy } = usePrivacyDialog()
  return (
    <footer className="site-footer">
      <span className="brand">J0sMedina</span>
      <span>© {YEAR} Jose Medina · {t.footer.place} · <button type="button" className="link-underline footer-privacy" onClick={openPrivacy}>{t.footer.privacy}</button></span>
      <a className="link-underline label" href="#inicio">{t.footer.top} ↑</a>
    </footer>
  )
}
