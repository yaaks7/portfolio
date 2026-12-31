'use client'
import { useSyncExternalStore } from 'react'

/** A finger, not a mouse. */
export const TOUCH = '(pointer: coarse)'

/** True when the media query matches. False on the server. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (done) => { const m = matchMedia(query); m.addEventListener('change', done); return () => m.removeEventListener('change', done) },
    () => matchMedia(query).matches,
    () => false,
  )
}
/** A small phone screen: `useMedia(PHONE)`. */
export const PHONE = '(max-width: 639px)'
/** When AppShell moves its pages to the bottom: `useMedia(NARROW)`. For what depends on it, such as a button that goes in `dock` or stays in the page. */
export const NARROW = '(max-width: 860px)'
