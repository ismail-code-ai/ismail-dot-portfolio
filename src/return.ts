import type { MouseEvent } from 'react'

type Place = { id: string, scroll: number, width: number, height: number }

// Store the departure link on the current history entry. The browser still
// owns page navigation, the URL, the Back button and the scroll gesture.
export function rememberLink(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  const place: Place = { id: event.currentTarget.id, scroll: scrollY, width: innerWidth, height: innerHeight }
  try {
    history.replaceState({ ...history.state, place }, '')
  } catch {
    // A restricted context can still follow the plain link.
  }
}

export function returningPlace(): Place | undefined {
  const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  return entry?.type === 'back_forward' ? history.state?.place : undefined
}
