/// <reference types="vite/client" />
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { copy, themes, type Locale, type Theme } from './content'
import { Navigation } from './Navigation'
import { Page, type Photos } from './Page'
import { projectAt } from './projects'
import { returningPlace } from './return'

const project = projectAt(location.pathname)
const place = returningPlace()
declare const __REVIEW_PHOTOS__: Photos | null

function preference(key: string, value?: string) {
  try {
    if (value) localStorage.setItem(key, value)
    return localStorage.getItem(key)
  } catch {
    return null
  }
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
  const readingPosition = useRef<{ element: Element, y: number } | 'end' | null>(null)
  const [locale, setLocale] = useState<Locale>(() => preference('locale') === 'ar' ? 'ar' : 'en')
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = preference('theme')
    return themes.find(option => option === saved) ?? 'system'
  })
  const t = copy[locale]

  function changeLocale(next: Locale) {
    const root = document.documentElement
    const bar = parseFloat(getComputedStyle(root).scrollPaddingTop)
    const opening = document.getElementById('top')
    if (scrollY > 0 && (!opening || opening.getBoundingClientRect().bottom <= bar + 1)) {
      // Keep the same reading position as the translated paragraphs reflow.
      const elements = document.querySelectorAll('section, article, footer, .study-lead, .full-image, .passage')
      const nearest = [...elements].map(element => ({ element, y: element.getBoundingClientRect().top }))
        .sort((a, b) => Math.abs(a.y - bar) - Math.abs(b.y - bar))[0]
      readingPosition.current = root.scrollHeight - innerHeight - scrollY <= 1 ? 'end' : nearest
    }
    setLocale(next)
  }

  useLayoutEffect(() => {
    const html = document.documentElement
    html.lang = locale
    html.dir = locale === 'ar' ? 'rtl' : 'ltr'
    html.dataset.theme = theme
    document.title = project ? project.title + ' — ISMAIL' : 'ISMAIL — ' + t.work
    preference('locale', locale)
    preference('theme', theme)
    const position = readingPosition.current
    if (position === 'end') window.scrollTo(0, html.scrollHeight)
    else if (position) window.scrollBy(0, position.element.getBoundingClientRect().top - position.y)
    readingPosition.current = null
  }, [locale, theme, t])

  useLayoutEffect(() => {
    const back = place && document.getElementById(place.id)
    const anchor = back || document.getElementById(location.hash.slice(1))
    if (!anchor) return
    // On a return from a case study, reserve the track before focusing the
    // project. Its position should survive the asynchronous renderer import.
    const track = document.getElementById('top')
    if (track && anchor !== track && track.querySelector('.hero') &&
        document.querySelector('#dotify .cover') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      track.classList.add('preparing')
    }
    anchor.focus({ preventScroll: true })
    if (back && place.width === innerWidth && place.height === innerHeight) {
      window.scrollTo(0, place.scroll)
    } else {
      anchor.scrollIntoView({ block: back ? 'center' : 'start' })
    }
  }, [])

  useEffect(() => {
    if (project) return
    const track = document.getElementById('top')!
    const face = track.querySelector<HTMLImageElement>('.hero')
    const product = document.querySelector<HTMLImageElement>('#dotify .cover')
    if (!face || !product) {
      track.classList.remove('preparing')
      return
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let generation = 0
    let cleanup: (() => void) | undefined
    async function sync() {
      const current = ++generation
      cleanup?.()
      if (reduced.matches) {
        track.classList.remove('preparing')
        return
      }
      try {
        const [motion] = await Promise.all([
          import('./motion'), decodeImage(face!), decodeImage(product!), document.fonts.ready,
        ])
        if (generation !== current) return
        const anchor = document.getElementById(place?.id ?? location.hash.slice(1))
        const offset = anchor?.getBoundingClientRect().top
        track.classList.remove('preparing')
        cleanup = motion.mount(track, face!, product!)
        if (anchor?.id === 'reveal-action') {
          if (document.activeElement === document.body) anchor.focus({ preventScroll: true })
        } else if (anchor && anchor !== track && offset !== undefined && Math.abs(offset) < innerHeight) {
          window.scrollBy(0, anchor.getBoundingClientRect().top - offset)
        }
      } catch {
        if (generation !== current) return
        track.classList.remove('preparing')
        const anchor = document.getElementById(location.hash.slice(1))
        if (anchor === document.activeElement) anchor?.scrollIntoView()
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

  const header = <Navigation locale={locale} theme={theme} study={!!project}
    onLocale={changeLocale} onTheme={setTheme} />

  return <Page locale={locale} project={project} navigation={header} photos={__REVIEW_PHOTOS__} />
}

createRoot(document.getElementById('root')!).render(<App />)
