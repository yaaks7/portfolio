'use client'
import { useEffect, useState, type RefObject } from 'react'
import { useElement } from './use-size'

export type StyleName = 'limbe' | 'trame' | 'moire' | 'calque' | 'focale'

/** Tells which style an element sits in, and changes `tick` each time the style or the mode changes. */
export function useLook(ref: RefObject<HTMLElement | null>) {
  const el = useElement(ref), [look, setLook] = useState<{ style: StyleName | null; tick: number }>({ style: null, tick: 0 })
  useEffect(() => {
    const host = el?.closest<HTMLElement>('[data-style]')
    if (!host) return
    const update = () => setLook((l) => ({ style: host.dataset.style as StyleName, tick: l.tick + 1 }))
    update()
    const watch = new MutationObserver(update)
    watch.observe(host, { attributes: true, attributeFilter: ['data-style', 'data-mode'] })
    const scheme = matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', update)
    return () => { watch.disconnect(); scheme.removeEventListener('change', update) }
  }, [el])
  return look
}

export type RGB = [number, number, number]
/** Reads a color token at an element, so local scopes such as an alert cell are respected. */
export function readColor(el: Element, name: string): RGB {
  let v = getComputedStyle(el).getPropertyValue(name).trim()
  if (v.length === 4) v = v.replace(/[^#]/g, '$&$&') // Build tools shorten #000000 to #000.
  const n = parseInt(v.slice(1), 16)
  return v.length === 7 && !Number.isNaN(n) ? [n >> 16, (n >> 8) & 255, n & 255] : [128, 128, 128]
}
/** The inks of a style whose matter needs several. Empty for the others. */
export const readSheets = (el: Element): RGB[] => { const style = getComputedStyle(el); return ['--ds-sheet-1', '--ds-sheet-2', '--ds-sheet-3'].filter((n) => style.getPropertyValue(n)).map((n) => readColor(el, n)) }
export const isDark = ([r, g, b]: RGB) => r * 0.3 + g * 0.6 + b * 0.1 < 128
