'use client'
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { useFrame } from '../../lib/use-frame'
import { isDark, readColor, readSheets, useLook, type RGB } from '../../lib/use-look'
import { useMedia } from '../../lib/use-media'
import { useSize } from '../../lib/use-size'
import { effects } from '.'
import type { Base, EffectMatter } from './types'

export const STILL = '(prefers-reduced-motion: reduce)'
export type Level = number | (() => number)

/** Prepares a canvas over `box` and draws on it, one frame at a time while `moving`, or once. */
export function useMatter(box: RefObject<HTMLElement | null>, canvas: RefObject<HTMLCanvasElement | null>, { moving, fps = 60, pad = 0, tone = '--ds-matter', scene, draw }: {
  moving: boolean
  fps?: number
  /** Room around the box. */
  pad?: number
  /** The token that gives the color. */
  tone?: string
  /** Anything else that changes the drawing. Needed when nothing moves. */
  scene?: string
  draw: (matter: EffectMatter, ctx: CanvasRenderingContext2D, base: Base, still: boolean) => void
}) {
  const size = useSize(box), look = useLook(box), still = useMedia(STILL)
  const [matter, setMatter] = useState<EffectMatter | null>(null), colors = useRef<{ color: RGB; sheets: RGB[]; bg: RGB; dark: boolean; alert: boolean } | null>(null), seconds = useRef(0), sharp = useRef(2), late = useRef(0)
  const width = size.width + 2 * pad, height = size.height + 2 * pad, ready = !!matter && size.width > 0 && size.height > 0

  useEffect(() => {
    let live = true
    const load = look.style && effects[look.style]
    if (load) load().then((m) => { if (live) setMatter(m.matter) }, () => {}) // Offline, the block stays without its drawing.
    return () => { live = false }
  }, [look.style])

  const latest = useRef(draw)
  useEffect(() => { latest.current = draw })
  const frame = useCallback((t: number) => {
    const el = canvas.current, c = colors.current
    if (!el || !c || !matter) return
    seconds.current = t
    const dpr = Math.min(devicePixelRatio || 1, sharp.current), w = Math.round(width * dpr), h = Math.round(height * dpr), ctx = el.getContext('2d')!
    if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, width, height)
    const began = performance.now()
    latest.current(matter, ctx, { width, height, dpr, t, ...c }, still)
    // A device that cannot keep up draws fewer pixels from then on.
    if (sharp.current > 1 && (late.current = performance.now() - began > 12 ? late.current + 1 : 0) > 12) sharp.current = 1
  }, [canvas, matter, width, height, still])

  useEffect(() => {
    if (!ready || !box.current) return
    const bg = readColor(box.current, '--ds-bg')
    colors.current = { color: readColor(box.current, tone), sheets: readSheets(box.current), bg: readColor(box.current, '--ds-surface'), dark: isDark(bg), alert: tone !== '--ds-matter' }
    frame(seconds.current || 1.7) // A first frame at once, and the only one when nothing moves.
  }, [ready, look, tone, frame, box, moving, scene])
  useFrame(box, ready && moving && !still, frame, fps)
  return { still, ready, redraw: frame }
}

/** Follows a value the way a needle does: up fast, down slowly. */
export function useNeedle(level: Level | undefined) {
  const now = useRef(0), from = useRef(level)
  useEffect(() => { from.current = level })
  return useCallback((still = false) => {
    const l = from.current, to = Math.min(1, Math.max(0, typeof l === 'function' ? l() : (l ?? 0)))
    now.current = still ? to : now.current + (to - now.current) * (to > now.current ? 0.35 : 0.12)
    return now.current
  }, [])
}
