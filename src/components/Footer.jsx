import { useLanguage } from '../hooks/useLanguage.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <span className="brand">J0sMedina</span>
      <span>© {YEAR} Jose Medina · {t.footer.place}</span>
      <a className="link-underline label" href="#inicio">{t.footer.top} ↑</a>
    </footer>
  )
}
