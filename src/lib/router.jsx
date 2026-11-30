import { useSyncExternalStore } from 'react'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const listeners = new Set()

function readPath() {
  let path = window.location.pathname
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length)
  path = path.replace(/\/+$/, '')
  return path || '/'
}

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
  }
}

export function hrefFor(to) {
  return to === '/' ? `${BASE}/` : `${BASE}${to}`
}

export function navigate(to) {
  if (to === readPath()) return
  window.history.pushState(null, '', hrefFor(to))
  listeners.forEach((listener) => listener())
}

export function usePath() {
  return useSyncExternalStore(subscribe, readPath)
}

export function Link({ to, onClick, ...props }) {
  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return <a href={hrefFor(to)} onClick={handleClick} {...props} />
}
