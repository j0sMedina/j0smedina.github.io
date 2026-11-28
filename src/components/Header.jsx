import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { useFinePointer } from '../hooks/useFinePointer.js'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import NavDrops from './NavDrops.jsx'
import { EASE } from './Reveal.jsx'

const LINKS = [
  { id: 'sobre', key: 'about' },
  { id: 'proyectos', key: 'projects' },
  { id: 'servicios', key: 'services' },
]
const WATCHED = ['inicio', 'sobre', 'proyectos', 'servicios', 'contacto']

// Which section is under the middle of the viewport.
function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    WATCHED.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Header() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)

  // The bar gets shorter and more opaque once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The brass edge catches a highlight where the cursor passes (CSS reads --mx).
  const onMove = fine
    ? (e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
      }
    : undefined

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <motion.nav
        className="container site-nav"
        aria-label="Principal"
        onPointerMove={onMove}
        initial={reduce ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
      >
        <a href="#inicio" className="brand">J0sMedina</a>
        <div className="nav-links">
          {LINKS.map((l) => (
            <a
              key={l.id}
              className="link-underline nav-link"
              href={`#${l.id}`}
              aria-current={active === l.id ? 'location' : undefined}
            >
              {t.nav[l.key]}
              {active === l.id && (
                <motion.span
                  layoutId="nav-active"
                  className="nav-indicator"
                  aria-hidden="true"
                  transition={{ duration: 0.45, ease: EASE }}
                />
              )}
            </a>
          ))}
          <a className="nav-contact" href="#contacto" aria-current={active === 'contacto' ? 'location' : undefined}>
            {t.nav.contact}
          </a>
          <LanguageSwitcher />
        </div>
        <NavDrops />
      </motion.nav>
    </header>
  )
}
