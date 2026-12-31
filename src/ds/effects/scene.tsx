'use client'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { matters } from '../charts/matter'
import type { Matter } from '../charts/matter/types'
import { cx } from '../lib/cx'
import { useFrame } from '../lib/use-frame'
import { isDark, readColor, readSheets, useLook } from '../lib/use-look'
import { useMedia } from '../lib/use-media'
import { useSize } from '../lib/use-size'
import { STILL } from './matter/use-matter'

const TIME = 2.6
/** A series that climbs with setbacks, always the same one. */
const DEFAULT = (() => { let seed = 11, y = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; return Array.from({ length: 150 }, (_, i) => (y += (rnd() - 0.44) * 2 + Math.sin(i / 9) * 0.35)) })()
const average = (ys: number[], span: number) => { let sum = 0; return ys.map((y, i) => { sum += y; if (i >= span) sum -= ys[i - span]; return sum / Math.min(i + 1, span) }) }

/**
 * The first screen of a site: the matter of the style, large, behind a title. It draws itself once, then rests.
 * @use The top of a landing page, or a welcome screen. Give it `values` when the product has a series that means something.
 * @avoid Inside an app: the chart or the face already carry the matter. Twice on a page. Behind long text.
 * @example
 * <Scene>
 *   <h2 className="ds-title-1 max-w-[12em]">Learn a little every day</h2>
 *   <p className="mt-5 max-w-[30em] text-muted">Short lessons that remember what you forget.</p>
 *   <div className="mt-8 flex flex-wrap gap-3"><Button variant="primary" size="lg">Start</Button><Button size="lg">See a lesson</Button></div>
 * </Scene>
 */
export function Scene({ children, values, low, className }: {
  /** Title, one sentence, one or two buttons. They keep the light away from the words. */
  children: ReactNode
  /** The series that is drawn, at least 20 numbers. Without it, a neutral one. */
  values?: number[]
  /** Leaves room for what comes next in the first screen: the projects of a portfolio, the product itself. */
  low?: boolean
  className?: string
}) {
  const box = useRef<HTMLElement>(null), words = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const { width, height } = useSize(canvas), text = useSize(words), look = useLook(box), still = useMedia(STILL)
  const [matter, setMatter] = useState<Matter | null>(null), [rest, setRest] = useState(false)
  useEffect(() => { let live = true; const load = look.style && matters[look.style]; if (load) load().then((m) => { if (live) setMatter(() => m.matter) }, () => {}); return () => { live = false } }, [look.style])
  const key = values?.join() ?? ''
  const g = useMemo(() => {
    if (!width || !height) return null
    const ys = values && values.length >= 20 ? values : DEFAULT, n = ys.length, lo = Math.min(...ys), hi = Math.max(...ys), len = Math.round(width)
    // Under the words on a phone. On a wide screen the curve may climb beside them.
    const beside = width > 760 && text.width < width * 0.62, low = height - 44, high = beside ? height * 0.2 : Math.min(low - 70, text.height + (height - text.height) * 0.42)
    const left = words.current?.offsetLeft ?? 0, under = (words.current?.offsetTop ?? 0) + text.height + 32, edge = left + text.width + 24, reach = Math.max(120, (width - edge) * 0.3)
    const roof = (x: number) => { const part = Math.min(1, Math.max(0, (x - edge) / reach)), climb = part * part * (3 - 2 * part), floor = Math.min(low - 40, Math.max(high, under)); return beside ? floor + (high - floor) * climb : high }
    const at = (v: number[]) => Float32Array.from({ length: len }, (_, x) => {
      const p = (x / (len - 1)) * (n - 1), a = Math.floor(p), b = Math.min(a + 1, n - 1), k = (v[a] + (v[b] - v[a]) * (p - a) - lo) / (hi - lo || 1)
      return low - k * (low - roof(x))
    })
    const swing = ys.map((_, i) => { const w = ys.slice(Math.max(0, i - 5), i + 1); return ((Math.max(...w) - Math.min(...w)) / (hi - lo || 1)) })
    return { curve: at(ys), strands: [1 / 15, 2 / 15, 1 / 4, 2 / 5].map((r) => at(average(ys, Math.max(2, Math.round(n * r))))), swing: Float32Array.from({ length: len }, (_, x) => swing[Math.round((x / (len - 1)) * (n - 1))] * (low - roof(x))) }
  }, [width, height, text.width, text.height, key]) // eslint-disable-line react-hooks/exhaustive-deps

  const draw = (part: number) => {
    const el = canvas.current
    if (!el || !g || !matter) return
    const dpr = Math.min(devicePixelRatio || 1, 2), ctx = el.getContext('2d')!, w = Math.round(width * dpr), h = Math.round(height * dpr), len = Math.max(40, Math.round(g.curve.length * part)), cut = (a: Float32Array) => a.subarray(0, len)
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, width, height)
    try { matter(ctx, { width, height, dpr, curve: cut(g.curve), strands: g.strands.map(cut), swing: cut(g.swing), x0: 0, floor: height, color: readColor(el, '--ds-matter'), sheets: readSheets(el), dark: isDark(readColor(el, '--ds-bg')), emphasis: 'recent', alert: false, place: 'scene' }) } catch { /* Without WebGL the words stay alone. */ }
  }
  const go = !!matter && !!g && !rest && !still
  useFrame(box, go, (t) => { const k = Math.min(1, t / TIME); draw(1 - (1 - k) ** 3); if (k === 1) setRest(true) })
  useEffect(() => { if (rest || still) draw(1) }) // Again when the size, the style or the mode changes.
  return <section ref={box} className={cx('ds-scene', className)} data-low={low || undefined}><canvas ref={canvas} aria-hidden="true" /><div ref={words} className="ds-scene-words">{children}</div></section>
}
