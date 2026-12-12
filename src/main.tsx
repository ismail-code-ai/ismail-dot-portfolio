/// <reference types="vite/client" />
import { useEffect, useLayoutEffect, useState } from 'react'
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
  const injected = inputs?.[slot]
  const preview = slot === 'hero' && import.meta.env.MODE === 'portrait-review'
  const src = preview ? '/portrait.webp' : injected
  if (failed || !src || !preview && !src.startsWith('data:image/webp;base64,')) {
    return slot === 'hero' ? <span className="initial" aria-hidden="true">I</span> : null
  }
  return <img className={slot} src={src} alt={alt} onError={() => setFailed(true)} />
}

async function decodeImage(image: HTMLImageElement) {
  try {
    await image.decode()
  } catch (error) {
    // A browser can reject decode() for an already loaded, drawable image.
    if (!image.complete || !image.naturalWidth) throw error
  }
}

function App() {
  const [missingProduct, setMissingProduct] = useState(false)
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

  useEffect(() => {
    const track = document.getElementById('top')!
    const face = track.querySelector<HTMLImageElement>('.hero')
    const product = document.querySelector<HTMLImageElement>('#dotify img')
    if (!face || !product) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let generation = 0
    let cleanup: (() => void) | undefined
    async function sync() {
      const current = ++generation
      cleanup?.()
      if (reduced.matches) return
      try {
        const [motion] = await Promise.all([
          import('./motion'), decodeImage(face!), decodeImage(product!), document.fonts.ready,
        ])
        if (generation !== current) return
        const anchor = document.getElementById(location.hash.slice(1))
        const offset = anchor?.getBoundingClientRect().top
        cleanup = motion.mount(track, face!, product!)
        if (anchor && anchor !== track && offset !== undefined && Math.abs(offset) < innerHeight) {
          window.scrollBy(0, anchor.getBoundingClientRect().top - offset)
        }
      } catch {
        // Image, module or WebGL unavailable. The static page is already usable.
      }
    }
    reduced.addEventListener('change', sync)
    sync()
    return () => {
      generation++
      reduced.removeEventListener('change', sync)
      cleanup?.()
    }
  }, [])

  return <>
    <a className="skip" href="#work">{t.skip}</a>
    <div id="top">
      <div className="stage">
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
        <div className="caption" aria-hidden="true" dir="ltr">DOTIFY STUDIO</div>
      </div>
    </div>
    <main className="wrap">
      <section id="work" tabIndex={-1}>
        <h2>{t.work}</h2>
        {projects.map(project =>
          <article id={project.id} key={project.id}>
            {!(missingProduct && project.id === 'dotify') && <a className="shot" href={'/' + project.id + '.webp'}>
              {project.id === 'dotify' && <span>Orbital Bloom ↗</span>}
              <img src={'/' + project.id + '.webp'} width={project.width} height={project.height}
                onError={() => { if (project.id === 'dotify') setMissingProduct(true) }}
                alt={project.alt[locale]} />
            </a>}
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
