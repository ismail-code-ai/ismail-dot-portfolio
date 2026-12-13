import { useState } from 'react'
import { copy, type Locale } from './content'
import { rememberLink } from './return'
import { projects, type Capture, type Project } from './projects'

type ProjectProps = { project: Project, locale: Locale }

function ProjectImage({ image, locale, lazy = false, className, full = false, compact }: {
  image: Capture
  locale: Locale
  lazy?: boolean
  className?: string
  full?: boolean
  compact?: Capture
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const artwork = <img className={className} src={image.src} alt={image.alt[locale]}
    width={image.width} height={image.height} loading={lazy ? 'lazy' : 'eager'}
    onError={() => setFailed(true)} />
  if (compact) return <picture>
    <source media="(max-width: 540px)" srcSet={compact.src} width={compact.width} height={compact.height} />
    {artwork}
  </picture>
  if (!full) return artwork
  return <a className="full-image" id={'image-' + image.src.slice(1)} onClick={rememberLink} href={image.src}>
    {artwork}
    <span>{copy[locale].image} <span aria-hidden="true" className="outbound" /></span>
  </a>
}

export function SelectedWork({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return <section id="work" tabIndex={-1}>
    <h2>{t.work}</h2>
    <div className="work-list">
      {projects.map((project, index) => {
        const flagship = project.id === 'dotify'
        return <article key={project.id} id={project.id} tabIndex={-1}>
          <div className="project-entry">
            <div className="film-title">
              <span aria-hidden="true" dir="ltr">0{index + 1}</span>
              <h3 id={project.id + '-title'}><bdi dir="ltr" lang="en">{project.title}</bdi></h3>
            </div>
            <div className="project-art">
              <ProjectImage image={project.cover} className="cover" locale={locale} lazy={!flagship}
                compact={project.id === 'pulseform' ? project.detail : undefined} />
              {flagship && project.detail &&
                <ProjectImage image={project.detail} className="sculpture" locale={locale} lazy />}
            </div>
            <div className="project-text">
              <p>{project.story[locale].summary}</p>
              <a href={project.path} className="read-link project-link" id={project.id + '-action'}
                onClick={rememberLink} aria-labelledby={project.id + '-action ' + project.id + '-title'}>
                {t.read} <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      })}
    </div>
  </section>
}

export function CaseStudy({ project, locale }: ProjectProps) {
  const t = copy[locale]
  const story = project.story[locale]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <main id="case" className={'wrap study ' + project.id} tabIndex={-1}>
    <a className="back" href={'/#' + project.id}>
      <span aria-hidden="true" className="arrow">←</span> {t.back}
    </a>
    <h1><bdi dir="ltr" lang="en">{project.title}</bdi></h1>
    <div className="study-lead">
      <p>{story.introduction}</p>
      <ul lang="en" dir="ltr">
        {project.tools.map(tool => <li key={tool}>{tool}</li>)}
      </ul>
    </div>
    <div className="study-body">
      <ProjectImage image={project.cover} locale={locale} full />
      <div className="story">
        {story.sections.map((section, index) =>
          <div className="passage" key={index}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </div>
        )}
        {project.source && <a className="action" href={project.source} id="source" onClick={rememberLink}>
          {t.source}<span aria-hidden="true" className="outbound" />
        </a>}
      </div>
      {project.detail && <ProjectImage image={project.detail} locale={locale} full lazy />}
    </div>
    <a className="next-project" href={next.path} id="next" onClick={rememberLink}>
      <span>{t.next}</span>
      <span><bdi dir="ltr" lang="en">{next.title}</bdi> <span className="arrow" aria-hidden="true">→</span></span>
    </a>
  </main>
}
