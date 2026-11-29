import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { TextureLayer } from './Textures.jsx'
import { EASE } from './Reveal.jsx'
import Foliage from './Foliage.jsx'
import Magnetic from './Magnetic.jsx'
import CvButton from './CvButton.jsx'
import RainAtmosphere from './RainAtmosphere.jsx'
import { GithubIcon, LinkedinIcon, MailIcon, PinIcon, DropIcon, WindIcon } from './Icons.jsx'
import { useWeather } from '../hooks/useWeather.jsx'
import { useSarapiquiTime } from '../hooks/useSarapiquiTime.js'
import { GITHUB, LINKEDIN } from '../data/links.js'
import { useContactDialog } from './ContactDialog.jsx'

const emblemSrc = `${import.meta.env.BASE_URL}assets/brand/emblem-gold.png`
// A url() inside a CSS custom property is resolved against the stylesheet that uses it (/assets/…),
// not against the page, so with a relative base it must be made absolute first.
const emblemMaskUrl = new URL(emblemSrc, document.baseURI).href

// Staged entrance on the hero itself (no loading screen), about 1.7s end to end:
// light → emblem → title → role → lead → buttons.
const enter = (reduce, delay, y = 16, duration = 0.5) =>
  reduce
    ? { initial: false }
    : {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 },
        transition: { duration, delay, ease: EASE },
      }

export default function Hero() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref)
  const { openContact } = useContactDialog()
  const { weather, rainOn, toggleRain, level } = useWeather()
  const time = useSarapiquiTime()
  // one switch for every weather effect (rain and wind); always visible, so it doesn't pop in or vanish with the weather
  const canFx = !reduce

  // Scroll parallax: the emblem drifts up a little, the curves lag behind. Transform only.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48])
  const curvesY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70])

  return (
    <section ref={ref} id="inicio" className={`hero surface-deep${inView ? ' is-ambient' : ''}`}>
      <motion.div className="hero-light" aria-hidden="true" {...enter(reduce, 0, 0, 0.8)} />
      <motion.svg
        className="hero-curves"
        aria-hidden="true"
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        style={{ y: curvesY }}
      >
        <g fill="none" stroke="#B88A3B" strokeOpacity=".09">
          <ellipse cx="1060" cy="420" rx="260" ry="250" />
          <ellipse cx="1060" cy="420" rx="340" ry="320" />
          <ellipse cx="1060" cy="420" rx="430" ry="400" />
          <ellipse cx="1060" cy="420" rx="530" ry="490" />
          <path d="M0 700 C 300 640, 520 760, 820 690 S 1260 600, 1440 650" />
          <path d="M0 740 C 320 690, 540 800, 840 730 S 1270 650, 1440 700" />
        </g>
      </motion.svg>
      <TextureLayer type="stone" className="strong" />
      <div className="hero-beams" aria-hidden="true" />
      <RainAtmosphere mist storm />
      <Foliage variant="a" height={620} strength={0.32} tilt={-4} phase={0} pos={{ left: -30, bottom: -60 }} />
      <div className="vignette" aria-hidden="true" />
      <div className="edge-glow bottom" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title mask-title">
            <motion.span
              className="mask-inner"
              initial={reduce ? false : { y: '108%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.95, delay: 0.5, ease: EASE }}
            >
              J0sMedina
            </motion.span>
          </h1>
          <motion.p className="hero-role" {...enter(reduce, 0.85)}>{t.hero.role}</motion.p>
          <motion.p className="hero-lead" {...enter(reduce, 0.95)}>{t.hero.lead}</motion.p>
          <motion.div className="button-row" {...enter(reduce, 1.1, 16, 0.45)}>
            <Magnetic className="btn btn-solid" href="#proyectos">{t.hero.primary}</Magnetic>
            <CvButton />
          </motion.div>
          <motion.div className="hero-links" {...enter(reduce, 1.25, 12, 0.45)}>
            <a className="icon-btn" href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <button type="button" className="icon-btn" onClick={openContact} aria-haspopup="dialog" aria-label={t.contact.email}>
              <MailIcon />
            </button>
            {canFx && (
              <button type="button" className="icon-btn" aria-pressed={rainOn} aria-label={rainOn ? t.weather.fxOn : t.weather.fxOff} title={rainOn ? t.weather.fxOn : t.weather.fxOff} onClick={toggleRain}>
                {!weather?.level && (weather?.wind ?? 0) > 0 ? <WindIcon /> : <DropIcon />}
              </button>
            )}
            <span className="hero-place">
              <PinIcon />
              {t.footer.place}
              <span className="hero-weather">
                {' · '}
                <time>{time}</time>
              </span>
              {/* just the sky in one word, and only when there is something to say: the rain and the wind are
                  already drawn, so degrees and "windy" would repeat what the page shows */}
              {weather && weather.kind !== 'clear' && (
                <span className="hero-weather">
                  {' · '}
                  {t.weather[weather.kind]}
                </span>
              )}
            </span>
          </motion.div>
        </div>

        <motion.div className="hero-emblem" style={{ y: emblemY }}>
          {/* The emblem is lit in two beats: the glow rises first, then the emblem fades in inside it. */}
          <motion.div
            className="emblem-glow"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.25, ease: EASE }}
          />
          {/* glow lives on a wrapper; the mask stays on the image so it can't clip the glow */}
          <motion.div
            className="emblem-shadow"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
          >
            <img src={emblemSrc} alt={t.hero.emblemAlt} width="311" height="400" fetchPriority="high" />
            {level > 0 && !reduce && <span className="emblem-sheen" aria-hidden="true" style={{ '--emblem': `url(${emblemMaskUrl})` }} />}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
