import { Mark } from './Identity'
import { useState, type ReactNode } from 'react'
import { copy, type Locale } from './content'
import { Contact, Profile } from './Profile'
import { CaseStudy, SelectedWork } from './Work'
import { projects, type Project } from './projects'
import { rememberLink } from './return'

export type Photos = { hero: string, about: string }

type PageProps = {
  locale: Locale
  project?: Project
  navigation?: ReactNode
  photos: Photos | null
}

function Portrait({ slot, alt, src }: { slot: 'hero' | 'about', alt: string, src?: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return slot === 'hero' ? <span className="initial" aria-hidden="true">I</span> : null
  }
  const opening = slot === 'hero'
  return <img className={slot} src={src} alt={alt}
    width={opening ? 522 : 620} height={600} loading={opening ? 'eager' : 'lazy'}
    onError={() => setFailed(true)} />
}

// Share the same page structure with the static build. Native links stay
// available while the preference and motion controls load.
export function Page({ locale, project, navigation, photos }: PageProps) {
  const t = copy[locale]
  const header = navigation ?? <header className={project ? undefined : 'over-art'}>
    <div className="wrap bar">
      <a className="brand" href="/#top" dir="ltr" lang="en"><Mark />ISMAIL</a>
      <nav aria-label={t.navigation}>{Object.entries(t.nav).map(([id, label]) =>
        <a key={id} href={'/#' + id}>{label}</a>
      )}</nav>
      <a className="compact-link" href="/#work">{t.nav.work}</a>
    </div>
  </header>
  if (project) return <>
    <a className="skip" href="#case">{t.skipCase}</a>
    {header}
    <CaseStudy project={project} locale={locale} />
  </>

  return <>
    <a className="skip" href="#work">{t.skip}</a>
    {header}
    <div id="top" tabIndex={-1}>
      <div className="stage">
        <div className="opening wrap">
          <div>
            <h1>{t.name}</h1>
            <p>{t.intro}</p>
            {!navigation && locale === 'en' && <noscript><p lang="ar" dir="rtl">{copy.ar.intro}</p></noscript>}
            <a className="action" href="#work">{t.work} <span aria-hidden="true">↓</span></a>
          </div>
          <Portrait src={photos?.hero} slot="hero" alt={t.portrait} />
        </div>
        <div className="caption">
          <bdi lang="en" dir="ltr">DOTIFY STUDIO</bdi>
          <a href={projects[0].path} id="reveal-action" onClick={rememberLink} className="read-link">
            {t.read} <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
    <main className="wrap">
      <SelectedWork locale={locale} />
      <Profile locale={locale} photo={<Portrait src={photos?.about} slot="about" alt={t.smile} />} />
    </main>
    <Contact locale={locale} />
  </>
}
