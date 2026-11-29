import { useLanguage } from '../hooks/useLanguage.jsx'

// First stop for keyboard and screen-reader users: jumps past the navigation bar to the content.
// Invisible until it receives focus.
export default function SkipLink() {
  const { t } = useLanguage()
  return (
    <a className="skip-link" href="#contenido">
      {t.skip}
    </a>
  )
}
