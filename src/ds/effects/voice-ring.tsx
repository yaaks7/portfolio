'use client'
import { useRef, type CSSProperties } from 'react'
import type { FaceState } from '../agent/agent-face'
import { useText } from '../lib/text'
import { useMatter, useNeedle, type Level } from './matter/use-matter'

/**
 * A ring that moves with a voice. It says who is talking and what the agent is doing.
 * @use The middle of a voice screen, when the agent has no face in the product. `Voice` shows it with `look="ring"`.
 * @avoid A screen that already shows a large AgentFace or a chart with `signature`. A small size: under 160 pixels use AgentFace.
 * @example
 * const [state, setState] = useState<'idle' | 'listening' | 'thinking' | 'speaking' | 'attention'>('listening')
 * const level = () => 0.35 + 0.35 * Math.sin(performance.now() / 190) * Math.sin(performance.now() / 470)
 * <div className="grid justify-items-center gap-4">
 *   <VoiceRing name="Agent" state={state} level={level} />
 *   <Segments label="State" value={state} onChange={setState} options={[{ value: 'idle', label: 'Idle' }, { value: 'listening', label: 'Listens' }, { value: 'thinking', label: 'Thinks' }, { value: 'speaking', label: 'Speaks' }]} />
 * </div>
 */
export function VoiceRing({ name, state = 'idle', level, size = 280 }: {
  /** Name of the agent in this product. Screen readers hear the name and the state. */
  name: string
  state?: FaceState
  /** Loudness from 0 to 1, or the function returned by `useLevel(stream)`. */
  level?: Level
  /** Pixels, from 160 to 420. */
  size?: number
}) {
  const text = useText(), box = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null), needle = useNeedle(level)
  const turn = useRef(-2.2), even = useRef(0), before = useRef(0)
  useMatter(box, canvas, {
    moving: state !== 'off' && state !== 'error', tone: state === 'attention' || state === 'error' ? '--ds-alert-fill' : '--ds-matter', scene: state,
    draw: (m, ctx, b, still) => {
      const gap = Math.min(0.1, Math.max(0, b.t - before.current)); before.current = b.t
      // Thinking turns the light. Speaking and listening spread it all around.
      if (state === 'thinking') turn.current += gap * 2.6
      even.current += ((state === 'speaking' ? 0.9 : state === 'listening' ? 0.45 : 0) - even.current) * (still ? 1 : Math.min(1, gap * 5))
      const l = needle(still)
      m.ring(ctx, { ...b, level: state === 'speaking' || state === 'listening' ? l : 0.06 + 0.04 * Math.sin(b.t * 1.4), even: even.current, turn: turn.current })
    },
  })
  return <span ref={box} role="img" aria-label={`${name}, ${text.face[state]}`} className="ds-ring" data-state={state} style={{ '--ds-face-size': `${size}px` } as CSSProperties}><canvas ref={canvas} aria-hidden="true" /></span>
}
