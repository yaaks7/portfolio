'use client'
import { useLayoutEffect, useRef, useSyncExternalStore, type AnchorHTMLAttributes } from 'react'
import { toMain } from './to-main'

/** The part of the page that the address names: `#limits`, or `#/guide#limits` when pages are in the hash. */
const part = () => { const h = location.hash.slice(1), id = h.startsWith('/') ? h.split('#')[1] : h; return id ? document.getElementById(decodeURIComponent(id)) : null }

/** The address of a part of this page, to copy or to share: `#limits`, or `#/guide#limits` when pages are in the hash. */
export const partHref = (id: string) => `${location.hash.startsWith('#/') ? `#${location.hash.slice(1).split('#')[0]}` : ''}#${id}`

const listen = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }

/** A link for an app without a router, whose pages are in the hash: `/runs` goes to `#/runs`. Give it to DesignSystem: `link={HashLink}`. */
export function HashLink({ href = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={href.startsWith('/') ? `#${href}` : href} {...rest} />
}

// A link to a part of the page, `#reviews`, is not a page: the browser goes to the part, and the address of the page comes back.
let page = ''
const read = () => {
  const h = location.hash.slice(1)
  if (!h || h.startsWith('/')) page = h
  else if (page && document.getElementById(h)) history.replaceState(history.state, '', `#${page}`)
  return page
}

/** The page in the hash: `#/runs/12?kind=long` gives `path` "/runs/12" and `query.get('kind')` "long". `/guide#limits` is the page "/guide" at its title "limits". */
export function useHashPage() {
  const hash = useSyncExternalStore(listen, read, () => ''), [path, query] = (hash.startsWith('/') ? hash : '/').split('#')[0].split('?')
  return { path, query: new URLSearchParams(query) }
}

/** Goes to a page of the hash. With `replace`, the back button does not count it: for a filter or a search kept in the address, or for the page of an order once it is placed. */
export function goTo(to: string, { replace }: { replace?: boolean } = {}) {
  if (!replace) { location.hash = to; return }
  const same = to.split('?')[0] === page.split('?')[0]
  history.replaceState(same ? history.state : { ...history.state, y: 0 }, '', `#${to}`); dispatchEvent(new HashChangeEvent('hashchange'))
}

const path = () => (location.pathname.replace(/\/+$/, '') || '/') + location.search
const back = (f: () => void) => { addEventListener('popstate', f); return () => removeEventListener('popstate', f) }

/** The page in a real address, for a public site without a router: `/fr/contact?show=error` gives `path` "/fr/contact" and `query.get('show')` "error". The host must send the same file for each address, or one file for each. */
export function usePath() {
  const [at, query] = useSyncExternalStore(back, path, () => '/').split('?')
  return { path: at, query: new URLSearchParams(query) }
}

/** Goes to a page with a real address. With `replace`, the back button does not count it. */
export function goToPath(to: string, { replace }: { replace?: boolean } = {}) {
  const [where, id] = to.split('#')
  if (where === path()) { if (id) location.hash = id; else scrollTo(0, 0); return }
  if (replace) history.replaceState({ ...history.state, y: 0 }, '', to)
  else history.pushState(null, '', to)
  dispatchEvent(new PopStateEvent('popstate', { state: history.state }))
}

/** A link between pages with real addresses, without a reload. Give it to DesignSystem: `link={PathLink}`. A new tab, a file and another site work as usual. */
export function PathLink({ href = '', onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...rest} href={href} onClick={(e) => {
      onClick?.(e)
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target || href.startsWith('#') || (href.includes('#') && href.split('#')[0] === path())) return
      e.preventDefault(); goToPath(href)
    }} />
  )
}

/** The page the address names, without what comes after `?` and without the part. */
const place = () => { const h = location.hash.slice(1); return location.pathname + (h.startsWith('/') ? h.split(/[?#]/)[0] : '') }

/**
 * What a change of page owes to people, for an app that does it by itself: the new page starts at the top, the focus goes to it, and going back finds the place that was left.
 * Call it once, in App: `usePageChange(path)`, with the `path` of `useHashPage` or of `usePath`. Next.js and React Router have their own way: do not use it there. For a ListDetail, give the address of the list, `/runs` for `/runs/12` too: it moves the focus by itself.
 */
export function usePageChange(page: string) {
  const first = useRef(true), timer = useRef(0)
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    const write = () => { if (history.state?.y !== scrollY) history.replaceState({ ...history.state, y: scrollY }, '') }
    const keep = () => { clearTimeout(timer.current); timer.current = window.setTimeout(write, 100) }
    // A link pressed just after a scroll: the place is written before the page goes.
    // Another part of the same page: the browser does not know the parts of `#/guide#limits`.
    const jump = () => { if (location.hash.startsWith('#/')) part()?.scrollIntoView() }
    // Back to another part of the same page: the browser no longer moves by itself.
    let was = place()
    const inside = (e: PopStateEvent) => {
      const same = was === place(), y = history.state?.y as number | undefined
      was = place()
      if (!same || !e.isTrusted) return
      if (y !== undefined) scrollTo(0, y); else part()?.scrollIntoView()
    }
    addEventListener('popstate', inside); addEventListener('scroll', keep, { passive: true }); addEventListener('click', write, true); addEventListener('hashchange', jump)
    return () => { removeEventListener('popstate', inside); removeEventListener('hashchange', jump); removeEventListener('scroll', keep); removeEventListener('click', write, true); clearTimeout(timer.current) }
  }, [])
  useLayoutEffect(() => {
    clearTimeout(timer.current)
    const kept = history.state?.y as number | undefined, y = kept ?? 0, named = kept === undefined && /#[^/]/.test(location.hash)
    if (first.current) first.current = false
    else { toMain(); scrollTo(0, y) }
    if (named) part()?.scrollIntoView()
    if (!y && !named) return
    const go = () => { if (named) { part()?.scrollIntoView(); return !!part() } if (document.documentElement.scrollHeight < y + innerHeight) return false; scrollTo(0, y); return true }
    // A page that still loads is too short: it gets there when its content comes, unless people move first.
    // Once it is there, it holds for a moment: a picture or a frame above can still find its height.
    const moves = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    let end = setTimeout(() => stop(), 4000), there = false
    const grow = new ResizeObserver(() => { if (go() && !there) { there = true; clearTimeout(end); end = setTimeout(stop, 700) } })
    // The key that opened the page is still on its way up: it is older than the page.
    const since = performance.now(), leave = (e: Event) => { if (e.timeStamp >= since) stop() }
    function stop() { grow.disconnect(); clearTimeout(end); for (const e of moves) removeEventListener(e, leave) }
    grow.observe(document.body); for (const e of moves) addEventListener(e, leave, { passive: true })
    return stop
  }, [page])
}
