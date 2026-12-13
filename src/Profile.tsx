import { siReact, siTypescript, siJavascript, siThreedotjs, siGsap, siVite, siGithub, siVercel } from 'simple-icons'
import { Services } from './Services'
import type { ReactNode } from 'react'
import { copy, profile, type Locale } from './content'
import { rememberLink } from './return'

const icons: Record<string, { path: string }> = {
  React: siReact, TypeScript: siTypescript, JavaScript: siJavascript, 'Three.js': siThreedotjs,
  GSAP: siGsap, Vite: siVite, GitHub: siGithub, Vercel: siVercel,
}

function Icon({ name }: { name: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
    <path d={icons[name].path} />
  </svg>
}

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
    <Services locale={locale} />
    <section id="tools" tabIndex={-1} aria-labelledby="tools-title">
      <h2 id="tools-title">{t.tools}</h2>
      <dl>
        {Object.entries(tools).map(([key, names]) =>
          <div key={key}>
            <dt>{t[key as keyof typeof tools]}</dt>
            <dd lang="en" dir="ltr">{names.map(name => <span key={name}><Icon name={name} />{name}</span>)}</dd>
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
      <svg className="convergence" viewBox="0 0 900 146" fill="none" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) => {
          const y = 7 + i * 6
          return <path key={i} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"
            strokeDasharray="0 8" d={`M2 ${y} C260 ${y} 355 ${160 - y} 535 ${146 - y} S760 73 878 73`} />
        })}
        <circle cx="887" cy="73" r="10" fill="var(--red)" />
      </svg>
      <h2 id="contact-title">{t.contact}</h2>
      <div className="contact-links">
        <a href={profile} className="read-link" lang="en" dir="ltr" id="profile" onClick={rememberLink}>
          <Icon name="GitHub" />GitHub <span>@ismail-code-ai</span> <span aria-hidden="true" className="outbound" />
        </a>
        <a href="#top">{t.top} <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
}
