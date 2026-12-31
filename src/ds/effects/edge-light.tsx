'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useMedia, PHONE } from '../lib/use-media'
import { useMatter, useNeedle, type Level } from './matter/use-matter'

/** The light alone, laid over the closest positioned parent. EdgeLight and Composer use it. */
export function EdgeCanvas({ active, level, after = 3000 }: { active?: boolean; level?: Level; after?: number }) {
  const voice = level !== undefined, want = voice || !!active
  const box = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null), needle = useNeedle(level), pad = useMedia(PHONE) ? 14 : 28
  const [on, setOn] = useState(false), [here, setHere] = useState(false), power = useRef(0), before = useRef(0)
  // Short waits get no light: a flash looks like a fault. When the work ends, the light goes out before it leaves the page.
  useEffect(() => {
    if (want) { const id = setTimeout(() => { setOn(true); setHere(true) }, voice ? 0 : after); return () => clearTimeout(id) }
    setOn(false)
    const id = setTimeout(() => setHere(false), 500)
    return () => clearTimeout(id)
  }, [want, voice, after])
  useMatter(box, canvas, {
    moving: here, pad, scene: String(on),
    draw: (m, ctx, b, still) => {
      const gap = Math.min(0.1, Math.max(0, b.t - before.current)); before.current = b.t
      power.current = still ? (on ? 1 : 0) : power.current + ((on ? 1 : 0) - power.current) * Math.min(1, gap * 7)
      // The light follows the corners of the block it surrounds.
      const host = box.current?.parentElement, block = host?.classList.contains('ds-edge') ? host.firstElementChild : host, radius = block ? parseFloat(getComputedStyle(block).borderTopLeftRadius) || 0 : 0
      m.edge(ctx, { ...b, pad, radius: Math.min(radius, (b.height - 2 * pad) / 2), level: needle(still), head: voice ? null : b.t * 520, power: power.current })
    },
  })
  return <span ref={box} className="ds-edge-light" aria-hidden="true">{here && <canvas ref={canvas} style={{ inset: -pad, width: `calc(100% + ${2 * pad}px)`, height: `calc(100% + ${2 * pad}px)` }} />}</span>
}

/**
 * Light that runs along the border of a block while something works on it, or that rises with a voice.
 * @use The block an agent is working on, when the work lasts more than three seconds: a card being written, a cell being filled. Composer already has it.
 * @avoid Decoration: a border that is always lit says nothing. Rows of a table or a list. Loading a page: use Skeleton. A button: use its `loading`.
 * @example
 * const [busy, setBusy] = useState(true)
 * <div className="grid max-w-measure gap-6">
 *   <EdgeLight active={busy} after={0}>
 *     <Card title="Plan for the week"><p className="text-muted">{busy ? 'The agent moves two lessons to make room for the exam.' : 'Two lessons moved to Thursday.'}</p></Card>
 *   </EdgeLight>
 *   <div><Button onClick={() => setBusy(!busy)}>{busy ? 'Stop' : 'Start'}</Button></div>
 * </div>
 * @example
 * <div className="max-w-measure"><EdgeLight level={() => 0.45 + 0.4 * Math.sin(performance.now() / 210) * Math.sin(performance.now() / 530)}><Card title="Listening" text="The light follows the voice." /></EdgeLight></div>
 */
export function EdgeLight({ active, level, after = 3000, children }: {
  /** The work is going on. The light waits for `after`, then runs until it is false again. */
  active?: boolean
  /** Loudness from 0 to 1, or the function returned by `useLevel(stream)`. The light then rises along the bottom instead of running. */
  level?: Level
  /** Milliseconds of work before the light appears. Keep the default in a product. */
  after?: number
  /** One block with a visible border: Card, Cell, Composer. */
  children: ReactNode
}) {
  return <div className="ds-edge">{children}<EdgeCanvas active={active} level={level} after={after} /></div>
}
