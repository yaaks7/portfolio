'use client'
import { useEffect, useRef, type RefObject } from 'react'

// One animation loop for the page. It only calls what is on screen, and it stops when nothing is left to draw.
// The browser itself stops it in a hidden tab.
type Job = { run: (seconds: number) => void; gap: number; last: number; start: number; seen: boolean }
const jobs = new Map<Element, Job>()
let handle = 0, watch: IntersectionObserver | null = null

function tick(now: number) {
  handle = 0
  let busy = false
  for (const [el, j] of jobs) {
    if (!j.seen) continue
    busy = true
    if (now - j.last < j.gap - 2) continue
    j.last = now; j.start ||= now
    j.run((now - j.start) / 1000)
    el.setAttribute('data-moving', '')
  }
  if (busy) handle = requestAnimationFrame(tick)
}
const wake = () => { handle ||= requestAnimationFrame(tick) }

/** Calls `run` for each frame while `on` is true and the element is visible. `run` receives the seconds since it started. */
export function useFrame(ref: RefObject<Element | null>, on: boolean, run: (seconds: number) => void, fps = 60) {
  const last = useRef(run)
  useEffect(() => { last.current = run })
  useEffect(() => {
    const el = ref.current
    if (!on || !el) return
    watch ??= new IntersectionObserver((list) => {
      for (const e of list) { const j = jobs.get(e.target); if (j) { j.seen = e.isIntersecting; if (!j.seen) e.target.removeAttribute('data-moving') } }
      wake()
    }, { rootMargin: '80px' })
    jobs.set(el, { run: (s) => last.current(s), gap: 1000 / fps, last: 0, start: 0, seen: false })
    watch.observe(el)
    return () => { jobs.delete(el); watch?.unobserve(el); el.removeAttribute('data-moving') }
  }, [ref, on, fps])
}
