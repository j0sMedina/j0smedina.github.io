import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { TextureLayer } from './Textures.jsx'
import Reveal, { RevealLine, RevealTitle, EASE } from './Reveal.jsx'
import Foliage from './Foliage.jsx'
import RainAtmosphere from './RainAtmosphere.jsx'
import Magnetic from './Magnetic.jsx'
import Footer from './Footer.jsx'
import CvButton from './CvButton.jsx'
import { cv } from '../data/cv.js'
import { GITHUB, LINKEDIN } from '../data/links.js'
import { useEmailCopy } from '../hooks/useEmailCopy.js'
import { openWhatsapp } from '../hooks/useWhatsapp.js'

const emblemSrc = `${import.meta.env.BASE_URL}assets/brand/emblem-gold.png`

export default function Contact() {
  const { t, lang } = useLanguage()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref)
  const { copied, open: openEmail } = useEmailCopy()

  // The big emblem behind the message drifts and turns slowly as the section scrolls past.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const emblemY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -30])
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [reduce ? -8 : -14, reduce ? -8 : -5])

  return (
    <section ref={ref} id="contacto" className={`contact surface-deep${inView ? ' is-ambient' : ''}`}>
      <div className="contact-light" aria-hidden="true" />
      <TextureLayer type="stone" />
      <div className="hero-beams" aria-hidden="true" />
      <RainAtmosphere mist storm />
      <Foliage variant="c" height={540} strength={0.28} tilt={6} phase={6} hideOnMobile pos={{ left: -40, bottom: 30 }} />
      <div className="edge-glow top" aria-hidden="true" />
      <motion.img
        className="contact-emblem"
        src={emblemSrc}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: emblemY, rotate: emblemRotate }}
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 0.09, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.8, ease: EASE }}
      />

      <div className="container">
        <RevealTitle as="h2" className="contact-title">{t.contact.title}</RevealTitle>
        <Reveal as="p" className="contact-lead" delay={0.15}>{t.contact.lead}</Reveal>
        <Reveal className="button-row" delay={0.3}>
          <Magnetic
            className="btn btn-solid"
            href="#contacto"
            onClick={(e) => openWhatsapp(e, t.contact.whatsappMessage)}
            aria-label={t.contact.whatsappLabel}
          >
            {t.contact.whatsapp}
          </Magnetic>
          <Magnetic className="btn btn-outline" href="#contacto" onClick={openEmail} aria-live="polite">
            {copied ? t.contact.emailCopied : t.contact.email}
          </Magnetic>
          <Magnetic className="btn btn-outline" href={LINKEDIN} target="_blank" rel="noopener">{t.contact.linkedin}</Magnetic>
          <Magnetic className="btn btn-outline" href={GITHUB} target="_blank" rel="noopener">{t.contact.github}</Magnetic>
        </Reveal>
        <Reveal className="cv-block" delay={0.1}>
          <div className="cv-copy">
            <p className="label label-small">{t.contact.cvLabel}</p>
            <p className="cv-text">{t.contact.cvText}</p>
          </div>
          <div className="cv-pending">
            <CvButton className="btn btn-solid" />
            {!cv[lang] && <span className="label label-muted">{t.contact.cvSoon}</span>}
          </div>
        </Reveal>
        <RevealLine className="footer-line" />
        <Footer />
      </div>
    </section>
  )
}
