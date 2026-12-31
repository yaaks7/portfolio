'use client'
import { useEffect, useMemo, useRef, type CSSProperties } from 'react'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'
import { useFrame } from '../lib/use-frame'
import { isDark, readColor, readSheets, useLook } from '../lib/use-look'
import { faces } from './matter'

export type FaceState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'attention' | 'error' | 'off'
export type AgentFaceProps = {
  /** Name of the agent in this product. Screen readers hear the name and the state. */
  name: string
  /** attention: it needs the user. error: it failed. Nothing else changes its color. */
  state?: FaceState
  /** Pixels. 32 next to a message, 96 to 132 in a notice, 200 to 320 as the subject of a phone screen. */
  size?: number
  /** 3 to 24 numbers drawn into the face, first one at the top, then clockwise. Say on screen what they are. */
  values?: number[]
  /** One short label per value, written around the face: Mon, Tue. From 160 pixels, 12 at most. They need 28 pixels more on each side. */
  labels?: string[]
  /** Loudness from 0 to 1 while listening or speaking, or the function returned by `useLevel(stream)`. */
  level?: number | (() => number)
  className?: string
}

/**
 * The face of the assistant. It says what it is doing.
 * @use Next to its messages, in a notice, or large as the subject of a phone screen.
 * @avoid A person: use Avatar. More than one large face per screen.
 * @example
 * <AgentFace name="Agent" />
 * <AgentFace name="Agent" state="listening" level={0.6} />
 * <AgentFace name="Agent" state="thinking" />
 * <AgentFace name="Agent" state="speaking" />
 * <AgentFace name="Agent" state="attention" />
 * <AgentFace name="Agent" state="error" />
 * <AgentFace name="Agent" state="off" />
 * @example
 * <AgentFace name="Agent" size={220} values={[7.4, 6.2, 6.4, 6.1, 6.6, 7.6, 7.8]} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} />
 */
export function AgentFace({ name, state = 'idle', size = 112, values, labels, level, className }: AgentFaceProps) {
  const text = useText(), box = useRef<HTMLSpanElement>(null), look = useLook(box)
  const list = values && values.length > 2 ? values.join() : ''
  const shape = useMemo(() => {
    const v = list ? list.split(',').map(Number) : [1, 1, 1], lo = Math.min(...v), hi = Math.max(...v)
    const norm = v.map((x) => (hi === lo ? 1 : 0.12 + 0.88 * ((x - lo) / (hi - lo))))
    const at = (angle: number) => {
      const p = ((((angle / (2 * Math.PI)) % 1) + 1) % 1) * v.length, a = Math.floor(p) % v.length, b = (a + 1) % v.length
      const f = p - Math.floor(p), e = f * f * (3 - 2 * f)
      return norm[a] + (norm[b] - norm[a]) * e
    }
    return { at, data: !!list, lobes: list ? v.length : 7 }
  }, [list])
  const around = list && labels?.length === values!.length ? labels : null
  const live = typeof level === 'function'
  useFrame(box, live, () => { if (live) box.current?.style.setProperty('--ds-level', level().toFixed(3)) })
  // Color changes in these two states, so the matter is drawn again.
  const signal = state === 'attention' || state === 'error'

  useEffect(() => {
    const el = box.current, load = look.style && faces[look.style]
    if (!el || !load) return
    let here = true
    load().then(({ face, layers: count = 1 }) => {
      if (!here) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const layers = [...el.querySelectorAll('canvas')].slice(0, count).map((c) => {
        c.width = c.height = Math.round(size * dpr)
        const ctx = c.getContext('2d')!
        ctx.scale(dpr, dpr)
        return ctx
      })
      face(layers, { size, color: readColor(el, '--ds-face'), sheets: readSheets(el), dark: isDark(readColor(el, '--ds-bg')), alert: signal, ...shape })
    }).catch(() => {}) // Offline, the disc and the eyes stay.
    return () => { here = false }
  }, [look, size, shape, signal])

  return (
    <span ref={box} role="img" aria-label={[name, text.face[state], ...(around ?? []).map((l, i) => `${l} ${values![i]}`)].join(', ')} className={cx('ds-face', className)} data-state={state} data-labels={!!around || undefined} style={{ '--ds-face-size': `${size}px`, ...(live ? {} : { '--ds-level': level ?? 0 }) } as CSSProperties}>
      <span className="ds-face-matter"><canvas /><canvas /><canvas /></span>
      <span className="ds-face-disc" />
      <span className="ds-face-eyes"><i /><i /></span>
      {around?.map((l, i) => { const a = (i / around.length) * 2 * Math.PI; return <span key={i} className="ds-face-label" style={{ '--x': Math.sin(a).toFixed(4), '--y': (-Math.cos(a)).toFixed(4) } as CSSProperties}>{l}</span> })}
    </span>
  )
}
