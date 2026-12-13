import type { ReactNode } from 'react'
import { copy, profile, type Locale } from './content'
import { rememberLink } from './return'

const tools = {
  interface: ['React', 'TypeScript', 'JavaScript'],
  motion: ['Three.js', 'GSAP'],
  workflow: ['Vite', 'GitHub', 'Vercel'],
}

export function Profile({ locale, photo }: { locale: Locale, photo?: ReactNode }) {
  const t = copy[locale]
  return <>
    <section id="about" tabIndex={-1} aria-labelledby="about-title">
      {photo}
      <h2 id="about-title">{t.about}</h2>
      <div className="biography">
        <p>{t.bio}</p>
        <p>{t.detail}</p>
      </div>
    </section>
    <section id="tools" tabIndex={-1} aria-labelledby="tools-title">
      <h2 id="tools-title">{t.tools}</h2>
      <dl>
        {Object.entries(tools).map(([key, names]) =>
          <div key={key}>
            <dt>{t[key as keyof typeof tools]}</dt>
            <dd lang="en" dir="ltr">{names.map(name => <span key={name}>{name}</span>)}</dd>
          </div>
        )}
      </dl>
    </section>
  </>
}

export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale]
  return <footer id="contact" tabIndex={-1} aria-labelledby="contact-title">
    <div className="wrap">
      <h2 id="contact-title">{t.contact}</h2>
      <div className="contact-links">
        <a href={profile} className="read-link" lang="en" dir="ltr" id="profile" onClick={rememberLink}>
          GitHub <span>@ismail-code-ai</span> <span aria-hidden="true" className="outbound" />
        </a>
        <a href="#top">{t.top} <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
}
