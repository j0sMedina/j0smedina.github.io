import { useLanguage } from '../hooks/useLanguage.jsx'
import Reveal, { RevealLine } from './Reveal.jsx'
import Foliage from './Foliage.jsx'
import RainAtmosphere from './RainAtmosphere.jsx'

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="sobre" className="about surface-mid" aria-label={t.about.label}>
      <div className="about-light" aria-hidden="true" />
      <div className="tech-grid" aria-hidden="true" />
      <RainAtmosphere />
      <Foliage variant="c" flip height={520} strength={0.28} tilt={-8} phase={3} pos={{ right: -40, top: '4%' }} />
      <div className="container about-grid">
        <div className="about-label">
          <RevealLine vertical className="about-line" />
        </div>
        <div className="about-main">
          <Reveal as="p" kind="title" className="about-text">
            {t.about.text}
            <em>{t.about.highlight}</em>
          </Reveal>
          <Reveal as="p" delay={0.15} className="about-extra">{t.about.extra}</Reveal>
        </div>
      </div>
    </section>
  )
}
