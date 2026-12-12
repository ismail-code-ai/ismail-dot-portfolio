import { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { copy, projects } from './content'

type Locale = keyof typeof copy
const themes = ['system', 'light', 'dark']

function preference(key: string, value?: string) {
  try {
    if (value) localStorage.setItem(key, value)
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

// A private browser context can supply already cropped images in memory.
function Portrait({ slot, alt }: { slot: 'hero' | 'about', alt: string }) {
  const [failed, setFailed] = useState(false)
  const inputs = (window as Window & { portraits?: Record<string, string> }).portraits
  const src = inputs?.[slot]
  if (failed || !src?.startsWith('data:image/webp;base64,')) {
    return slot === 'hero' ? <span className="initial" aria-hidden="true">I</span> : null
  }
  return <img className={slot} src={src} alt={alt} onError={() => setFailed(true)} />
}

function App() {
  const [locale, setLocale] = useState<Locale>(() => preference('locale') === 'ar' ? 'ar' : 'en')
  const [theme, setTheme] = useState(() => {
    const saved = preference('theme')
    return saved && themes.includes(saved) ? saved : 'system'
  })
  const t = copy[locale]
  const other = locale === 'en' ? 'ar' : 'en'

  useLayoutEffect(() => {
    const html = document.documentElement
    html.lang = locale
    html.dir = locale === 'ar' ? 'rtl' : 'ltr'
    html.dataset.theme = theme
    document.title = 'ISMAIL — ' + t.work
    preference('locale', locale)
    preference('theme', theme)
  }, [locale, theme, t])

  useLayoutEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return <>
    <a className="skip" href="#work">{t.skip}</a>
    <div className="stage" id="top">
      <header className="wrap">
        <a className="brand" href="#top" dir="ltr">ISMAIL</a>
        <nav>{Object.entries(t.nav).map(([key, label]) =>
          <a key={key} href={'#' + key}>{label}</a>
        )}</nav>
        <button lang={other} onClick={() => setLocale(other)}>
          {other === 'ar' ? 'العربية' : 'English'}
        </button>
        <select aria-label={t.theme} value={theme} onChange={e => setTheme(e.target.value)}>
          {themes.map((key, i) => <option key={key} value={key}>{t.options[i]}</option>)}
        </select>
      </header>
      <div className="opening wrap">
        <div>
          <h1>{t.name}</h1>
          <p>{t.intro}</p>
          <a className="action" href="#work">{t.work} <span aria-hidden="true">↓</span></a>
        </div>
        <Portrait slot="hero" alt={t.portrait} />
      </div>
    </div>
    <main className="wrap">
      <section id="work" tabIndex={-1}>
        <h2>{t.work}</h2>
        {projects.map(project =>
          <article id={project.id} key={project.id}>
            <a className="shot" href={'/' + project.id + '.webp'}>
              <img src={'/' + project.id + '.webp'} width={project.width} height={project.height}
                alt={project.alt[locale]} />
            </a>
            <div>
              <h3><a href={'#' + project.id} dir="ltr">{project.title}</a></h3>
              <p>{project[locale]}</p>
            </div>
          </article>
        )}
      </section>
      <section id="about">
        <div><h2>{t.about}</h2><p>{t.bio}</p></div>
        <Portrait slot="about" alt={t.smile} />
      </section>
      <section id="tools">
        <h2>{t.tools}</h2>
        <p dir="ltr" lang="en">React · TypeScript · JavaScript · Three.js · GSAP · Vite · GitHub · Vercel</p>
      </section>
    </main>
    <footer id="contact" className="wrap">
      <h2>{t.contact}</h2>
      <a className="action" href="https://github.com/ismail-code-ai" dir="ltr">GitHub ↗</a>
      <a href="#top">{t.top} ↑</a>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
