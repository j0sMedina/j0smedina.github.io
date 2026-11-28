import { useLanguage, useLocalized } from '../hooks/useLanguage.jsx'
import { services, stack } from '../data/services.js'
import { TextureLayer } from './Textures.jsx'
import Reveal, { RevealTitle } from './Reveal.jsx'
import Foliage from './Foliage.jsx'

export default function Services() {
  const { t } = useLanguage()
  const l = useLocalized()
  return (
    <section id="servicios" className="services surface-ivory">
      <TextureLayer type="paper" />
      <div className="ivory-vignette" aria-hidden="true" />
      <Foliage variant="b" ivory height={460} strength={0.24} tilt={4} phase={2} hideOnMobile pos={{ left: -50, bottom: -40 }} />
      <div className="container services-grid">
        <div className="services-intro">
          <Reveal as="p" className="label label-deep">{t.services.label}</Reveal>
          <RevealTitle as="h2" className="section-title">{t.services.title}</RevealTitle>
          <Reveal as="p" className="services-lead">{t.services.lead}</Reveal>
        </div>
        <div className="services-list">
          {services.map((s) => (
            <Reveal key={s.title.es} className="service-row">
              <h3>{l(s.title)}</h3>
              <p>{l(s.text)}</p>
            </Reveal>
          ))}
          <Reveal className="service-row service-extra">
            <h3>{t.services.extraTitle}</h3>
            <p>
              {t.services.extraText}{' '}
              <a className="link-underline" href="#contacto">{t.services.extraLink} →</a>
            </p>
          </Reveal>
          <Reveal as="p" className="mono-stack">{stack.join(' · ')}</Reveal>
        </div>
      </div>
    </section>
  )
}
