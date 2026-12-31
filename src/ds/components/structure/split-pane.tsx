'use client'
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { useText } from '../../lib/text'
import { useSize } from '../../lib/use-size'

/**
 * Two areas with a border that can be moved. On a narrow screen they go one above the other.
 * @use Work that needs two things at once: a text and its translation, a file and its preview, a problem and the code that solves it. As a whole page: `flush`, `className="px-[var(--ds-gutter)]"` on what each area holds, in an AppShell with `width="full"` and `fill`.
 * @avoid Fixed parts of a page: use Row. A list and what it opens: use ListDetail. A lesson with a text and a short exercise: use LessonPage.
 * @example
 * <SplitPane height={220} start={<p>The lesson</p>} end={<p>The exercise</p>} />
 */
export function SplitPane({ start, end, initial = 0.5, min = 280, height = '100%', flush, onResize }: {
  start: ReactNode
  end: ReactNode
  /** Share of the width given to the first area, from 0 to 1. */
  initial?: number
  /** Smallest width of each area, in pixels. Under twice this width, one goes above the other: 430 does it when AppShell becomes a phone. */
  min?: number
  /** Give it one: the areas scroll inside. */
  height?: number | string
  /** No space next to the border. For an editor or a table that brings its own. */
  flush?: boolean
  /** The new share, when the border is released. Save it to find it again. */
  onResize?: (share: number) => void
}) {
  const text = useText(), box = useRef<HTMLDivElement>(null), { width } = useSize(box), [share, setShare] = useState(initial)
  const stacked = width > 0 && width < min * 2, low = width ? Math.min(0.5, min / width) : 0.2
  const set = (v: number) => { const s = Math.max(low, Math.min(1 - low, v)); setShare(s); return s }
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget, r = box.current!.getBoundingClientRect(); let s = share
    el.setPointerCapture(e.pointerId)
    const move = (m: globalThis.PointerEvent) => { s = set((m.clientX - r.left) / r.width) }
    el.addEventListener('pointermove', move)
    el.addEventListener('lostpointercapture', () => { el.removeEventListener('pointermove', move); onResize?.(s) }, { once: true })
  }
  const key = (e: KeyboardEvent) => {
    const v = { ArrowLeft: share - 0.02, ArrowRight: share + 0.02, Home: low, End: 1 - low }[e.key]
    if (v !== undefined) { e.preventDefault(); const s = set(v); onResize?.(s) }
  }
  return (
    <div ref={box} className="ds-split" data-stacked={stacked || undefined} style={{ height: stacked ? undefined : height, '--share': `${share * 100}%` } as never}>
      <div className="ds-split-area" data-flush={flush || undefined} tabIndex={-1}>{start}</div>
      {!stacked && <div role="separator" tabIndex={0} aria-orientation="vertical" aria-label={text.resize} aria-valuenow={Math.round(share * 100)} aria-valuemin={Math.round(low * 100)} aria-valuemax={Math.round((1 - low) * 100)} className="ds-split-bar" onPointerDown={drag} onKeyDown={key} onDoubleClick={() => { const s = set(initial); onResize?.(s) }} />}
      <div className="ds-split-area" data-flush={flush || undefined} tabIndex={-1}>{end}</div>
    </div>
  )
}
