import { useState } from 'react'
import { copy, type Locale } from './content'
import { projects, type Capture, type Project } from './projects'

type ProjectProps = { project: Project, locale: Locale }

function ProjectImage({ image, locale, lazy = false, className, full = false }: {
  image: Capture
  locale: Locale
  lazy?: boolean
  className?: string
  full?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const artwork = <img className={className} src={image.src} alt={image.alt[locale]}
    width={image.width} height={image.height} loading={lazy ? 'lazy' : 'eager'}
    onError={() => setFailed(true)} />
  if (!full) return artwork
  return <a className="full-image" href={image.src}>
    {artwork}
    <span>{copy[locale].image} <span aria-hidden="true">↗</span></span>
  </a>
}

export function SelectedWork({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return <section id="work" tabIndex={-1}>
    <h2>{t.work}</h2>
    <div className="work-list">
      {projects.map(project => {
        const flagship = project.id === 'dotify'
        return <article key={project.id} id={project.id} tabIndex={-1}>
          <div className="project-entry">
            <div className="project-art">
              <ProjectImage image={project.cover} className="cover" locale={locale} lazy={!flagship} />
              {flagship && project.detail &&
                <ProjectImage image={project.detail} className="sculpture" locale={locale} lazy />}
            </div>
            <div className="project-text">
              <h3 id={project.id + '-title'}><bdi dir="ltr" lang="en">{project.title}</bdi></h3>
              <p>{project.story[locale].summary}</p>
              <a href={project.path} className="read-link project-link" id={project.id + '-action'}
                aria-labelledby={project.id + '-action ' + project.id + '-title'}>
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
        {story.sections.map(section =>
          <div className="passage" key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </div>
        )}
        {project.source && <a className="action" href={project.source}>
          {t.source}<span aria-hidden="true">↗</span>
        </a>}
      </div>
      {project.detail && <ProjectImage image={project.detail} locale={locale} full lazy />}
    </div>
    <a className="next-project" href={next.path}>
      <span>{t.next}</span>
      <span><bdi dir="ltr" lang="en">{next.title}</bdi> <span className="arrow" aria-hidden="true">→</span></span>
    </a>
  </main>
}

export function StaticIndex() {
  return <main className="wrap fallback">
    <h1>ISMAIL</h1>
    <p>{copy.en.intro}</p>
    <p lang="ar" dir="rtl">{copy.ar.intro}</p>
    <a className="action" href="#work">Selected work · <span lang="ar" dir="rtl">المشاريع</span> ↓</a>
    <SelectedWork locale="en" />
    <a className="action" href="https://github.com/ismail-code-ai">GitHub ↗</a>
  </main>
}
