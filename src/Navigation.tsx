import { useLayoutEffect, useRef, useState } from 'react'
import { copy, themes, type Locale, type Theme } from './content'

type NavigationProps = {
  locale: Locale
  theme: Theme
  onLocale: (locale: Locale) => void
  onTheme: (theme: Theme) => void
  study: boolean
}

// Observe boundaries instead of subscribing to every scroll in the opening.
function useSection(study: boolean) {
  const [current, setCurrent] = useState(study ? 'work' : 'top')
  useLayoutEffect(() => {
    if (study) return
    const sections = [...document.querySelectorAll<HTMLElement>('#top, main > section, footer')]
    const footer = sections.at(-1)!
    let observer: IntersectionObserver
    function locate() {
      const line = Math.floor(innerHeight * .28) + 1
      const here = sections.filter(element => element.getBoundingClientRect().top <= line).at(-1)
      const end = footer.getBoundingClientRect().bottom <= innerHeight + 2
      // A tall viewport can show several last sections at the same scroll
      // position. Keep the selected destination when it is fully in view.
      const target = sections.find(element => '#' + element.id === location.hash)
      const atTarget = target && target.getBoundingClientRect().top >=
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - 1
      setCurrent(end ? (atTarget ? target.id : footer.id) : here?.id || 'top')
    }
    function observe() {
      observer?.disconnect()
      const top = Math.floor(innerHeight * .28)
      observer = new IntersectionObserver(locate, {
        rootMargin: '-' + top + 'px 0px -' + (innerHeight - top - 1) + 'px 0px',
      })
      sections.forEach(element => observer.observe(element))
      locate()
    }
    const end = new IntersectionObserver(locate, { threshold: 1, rootMargin: '0px 0px 2px' })
    end.observe(footer)
    observe()
    window.addEventListener('resize', observe)
    window.addEventListener('hashchange', locate)
    return () => {
      observer.disconnect()
      end.disconnect()
      window.removeEventListener('resize', observe)
      window.removeEventListener('hashchange', locate)
    }
  }, [study])
  return current
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    {theme === 'light' ? <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </> : theme === 'dark' ?
      <path d="M10 3a9.2 9.2 0 1 0 11 11A8.5 8.5 0 0 1 10 3Z" /> :
      <><circle cx="12" cy="12" r="9" /><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z" /></>}
  </svg>
}

export function Navigation({ locale, theme, onLocale, onTheme, study }: NavigationProps) {
  const t = copy[locale]
  const other = locale === 'en' ? 'ar' : 'en'
  const current = useSection(study)
  const menu = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const desktop = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    if (!expanded) return
    function resized() {
      if (!toggle.current?.getClientRects().length && menu.current?.open) {
        const href = menu.current.querySelector('a:focus')?.getAttribute('href') || '/#work'
        menu.current.close()
        desktop.current?.querySelector<HTMLAnchorElement>('a[href="' + href + '"]')?.focus()
      }
    }
    window.addEventListener('resize', resized)
    return () => window.removeEventListener('resize', resized)
  }, [expanded])

  const links = Object.entries(t.nav).map(([id, label]) =>
    <a key={id} href={'/#' + id} aria-current={id === current ? 'location' : undefined}
      onClick={() => menu.current?.close()}>{label}</a>
  )

  return <header className={current === 'top' ? 'over-art' : undefined}>
    <div className="wrap bar">
      <a className="brand" href="/#top" dir="ltr" lang="en">ISMAIL</a>
      <nav ref={desktop} aria-label={t.navigation}>{links}</nav>
      <button lang={other} className="language" onClick={() => onLocale(other)}>
        {other === 'ar' ? 'العربية' : 'English'}
      </button>
      <div className="theme">
        <ThemeIcon theme={theme} />
        <select aria-label={t.theme} value={theme} onChange={e => onTheme(e.target.value as Theme)}>
          {themes.map((key, i) => <option key={key} value={key}>{t.options[i]}</option>)}
        </select>
      </div>
      <button className="toggle" ref={toggle} aria-controls="menu" aria-expanded={expanded}
        aria-haspopup="dialog" aria-label={t.open} onClick={() => {
          menu.current?.showModal()
          menu.current?.querySelector('a')?.focus()
          setExpanded(true)
        }}>
        <svg width="26" height="18" viewBox="0 0 26 18" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M1 5h24M1 13h24" />
        </svg>
      </button>
    </div>
    <dialog ref={menu} id="menu" aria-labelledby="menu-title" onClose={() => setExpanded(false)}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="wrap">
        <div className="menu-head">
          <span id="menu-title">{t.menu}</span>
          <button onClick={() => menu.current?.close()}>
            {t.close}
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 3l14 14M3 17 17 3" />
            </svg>
          </button>
        </div>
        <nav aria-label={t.navigation}>{links}</nav>
      </div>
    </dialog>
  </header>
}
