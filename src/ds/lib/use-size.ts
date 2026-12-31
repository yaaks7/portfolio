'use client'
import { useEffect, useState, type RefObject } from 'react'

/** The element behind a ref, also when it comes later: after loading, after an error. */
export function useElement(ref: RefObject<HTMLElement | null>) {
  const [el, set] = useState<HTMLElement | null>(null)
  useEffect(() => { set(ref.current) })
  return el
}

/** Width and height of an element, rounded, updated when it changes. */
export function useSize(ref: RefObject<HTMLElement | null>) {
  const el = useElement(ref), [size, set] = useState({ width: 0, height: 0 })
  useEffect(() => {
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const width = Math.round(e.contentRect.width), height = Math.round(e.contentRect.height)
      set((s) => (s.width === width && s.height === height ? s : { width, height }))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [el])
  return size
}
