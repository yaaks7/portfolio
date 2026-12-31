'use client'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useMedia } from '../lib/use-media'
import { STILL, useMatter } from './matter/use-matter'

const TIME = 760
const ease = (k: number) => 1 - (1 - k) ** 2.4
const useBefore = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Carries one view into another. A wave leaves the button that was pressed and uncovers the next view.
 * @use A strong moment inside one block: opening a review card, finishing a lesson, confirming an order.
 * @avoid Every change of page or of tab: it becomes tiring. A wait: use EdgeLight or Skeleton. Blocks taller than the screen. Two views of different heights: the page would jump, so give both the same `min-h-`.
 * @example
 * const [done, setDone] = useState(false)
 * <ViewWave view={done ? 'done' : 'question'}>
 *   {done
 *     ? <div className="grid min-h-72 content-center justify-items-center gap-4 bg-surface p-8 text-center"><p className="ds-title-2">Lesson finished</p><p className="text-muted">Twelve words learned today.</p><Button onClick={() => setDone(false)}>Go back</Button></div>
 *     : <div className="grid min-h-72 content-center justify-items-center gap-4 border border-line p-8 text-center"><p className="ds-title-3">One question left</p><p className="text-muted">What does a moving average remove?</p><Button variant="primary" onClick={() => setDone(true)}>The noise</Button></div>}
 * </ViewWave>
 */
export function ViewWave({ view, children, onDone }: {
  /** Names what is shown. The wave starts when it changes. */
  view: string
  /** The view of that name, with a background of its own. */
  children: ReactNode
  onDone?: () => void
}) {
  const box = useRef<HTMLDivElement>(null), top = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), still = useMedia(STILL)
  const from = useRef({ x: 0.5, y: 0.5 }), start = useRef(0), running = useRef(false), shown = useRef<{ view: string; node: ReactNode }>({ view, node: children })
  const [old, setOld] = useState<{ view: string; node: ReactNode } | null>(null)

  // The view that leaves stays under the new one until the wave has passed.
  if (shown.current.view !== view && old?.view !== shown.current.view) setOld(shown.current)
  useBefore(() => { shown.current = { view, node: children } })
  const leaving = old && old.view !== view ? old : null

  const end = useRef(() => {})
  end.current = () => { running.current = false; setOld(null); if (top.current) top.current.style.clipPath = ''; onDone?.() }
  useBefore(() => {
    if (!leaving || !box.current) return
    start.current = performance.now(); running.current = true
    // The button that was pressed is in the view that leaves, so the keyboard must not stay on it.
    if (document.activeElement === document.body || box.current.querySelector('[inert]')?.contains(document.activeElement)) top.current?.focus({ preventScroll: true })
    if (!still && top.current) top.current.style.clipPath = 'circle(0 at 0 0)'
    const id = setTimeout(() => end.current(), still ? 160 : TIME + 40)
    return () => clearTimeout(id)
  }, [leaving?.view, view]) // eslint-disable-line react-hooks/exhaustive-deps

  useMatter(box, canvas, {
    moving: !!leaving,
    draw: (m, ctx, b) => {
      if (!running.current || still) return // A last frame can come after the end.
      const k = Math.min(1, (performance.now() - start.current) / TIME), x = from.current.x * b.width, y = from.current.y * b.height
      const far = Math.max(Math.hypot(x, y), Math.hypot(b.width - x, y), Math.hypot(x, b.height - y), Math.hypot(b.width - x, b.height - y)), r = ease(k) * (far + 30)
      if (top.current) top.current.style.clipPath = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
      m.front(ctx, { ...b, x, y, r, power: Math.min(1, k * 7) * (1 - k ** 3) })
    },
  })
  const mark = (e: { target: EventTarget }) => {
    const b = box.current?.getBoundingClientRect(), t = (e.target as Element).closest('button, a, [role=button]')?.getBoundingClientRect()
    if (b && t) from.current = { x: (t.x + t.width / 2 - b.x) / b.width, y: (t.y + t.height / 2 - b.y) / b.height }
  }
  return (
    <div ref={box} className="ds-wave" data-running={leaving ? '' : undefined} onClickCapture={mark}>
      {leaving && <div key={leaving.view} className="ds-wave-view" inert>{leaving.node}</div>}
      <div key={view} ref={top} tabIndex={-1} className="ds-wave-view" data-new={leaving ? '' : undefined}>{children}</div>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  )
}
