import { Fragment, useId, useState } from 'react'
import { useLanguage, useLocalized } from '../hooks/useLanguage.jsx'
import { projects, statusLabels } from '../data/projects.js'
import { TextureLayer } from './Textures.jsx'
import Reveal, { RevealLine, RevealTitle } from './Reveal.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import Foliage from './Foliage.jsx'
import RainAtmosphere from './RainAtmosphere.jsx'

function Project({ project, reversed }) {
  const { t } = useLanguage()
  const l = useLocalized()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const study = project.caseStudy
  return (
    <article className="project" aria-labelledby={`${project.id}-title`}>
      <div className={`project-main${reversed ? ' is-reversed' : ''}`}>
      <div className="project-copy">
        <RevealLine className="project-rule" />
        <Reveal className="project-meta">
          <span>{l(project.meta)}</span>
          <span className={`status status-${project.status}`}>{l(statusLabels[project.status])}</span>
        </Reveal>
        <RevealTitle as="h3" delay={0.08} id={`${project.id}-title`} className="project-title">
          {project.name}
        </RevealTitle>
        <Reveal as="p" delay={0.16} className="label label-small">{t.projects.context}</Reveal>
        <Reveal as="p" delay={0.2} className="project-context">{l(project.context)}</Reveal>
        <Reveal as="p" delay={0.26} className="label label-small">{t.projects.solution}</Reveal>
        <Reveal as="ul" delay={0.3} className="project-features">
          {l(project.features).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </Reveal>
        <Reveal as="p" delay={0.38} className="mono-stack">{project.stack.join(' · ')}</Reveal>
        {(study || project.url) && (
          <Reveal delay={0.44} className="project-actions">
            {study && (
              <button
                type="button"
                className="link-underline project-link case-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? t.projects.caseClose : t.projects.caseOpen}
                <span className="case-toggle-mark" aria-hidden="true" />
              </button>
            )}
            {project.url && (
              <a className="link-underline project-link" href={project.url} target="_blank" rel="noopener">
                {t.projects.visit} →
              </a>
            )}
          </Reveal>
        )}
      </div>
      <ProjectVisual screenshots={project.screenshots} />
      </div>
    {study && (
      <div className={`case-panel${open ? ' is-open' : ''}`} id={panelId} inert={!open}>
        <div className="case-panel-inner">
          <div className="case-body">
            <p className="label label-small">{t.projects.decisions}</p>
            <ul className="case-decisions">
              {study.decisions.map((d) => (
                <li key={l(d.title)}>
                  <h4 className="case-decision-title">{l(d.title)}</h4>
                  <p>{l(d.text)}</p>
                </li>
              ))}
            </ul>
            {study.stackNote && <p className="case-note">{l(study.stackNote)}</p>}
            <p className="label label-small">{t.projects.result}</p>
            <p className="case-result">{l(study.result)}</p>
          </div>
        </div>
      </div>
    )}
    </article>
  )
}

export default function ProjectSection() {
  const { t } = useLanguage()
  return (
    <section id="proyectos" className="projects surface-mid">
      <TextureLayer type="stone" className="soft" />
      <div className="projects-light" aria-hidden="true" />
      <RainAtmosphere />
      <Foliage variant="b" flip height={520} strength={0.22} tilt={-6} phase={5} hideOnMobile pos={{ right: -60, top: '54%' }} />
      <div className="container">
        <div className="section-head">
          <RevealTitle as="h2" className="section-title">{t.projects.title}</RevealTitle>
          <Reveal as="p" className="label label-muted">{t.projects.kicker}</Reveal>
        </div>
        {projects.map((p, i) => (
          <Fragment key={p.id}>
            {i > 0 && (
              <div className="project-divider">
                <RevealLine className="divider-base" />
                <RevealLine className="divider-accent" />
              </div>
            )}
            <Project project={p} reversed={i % 2 === 1} />
          </Fragment>
        ))}
      </div>
    </section>
  )
}
