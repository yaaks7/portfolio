'use client'
import { Slider } from '@base-ui/react/slider'
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { clock } from '../../lib/format'
import { useText } from '../../lib/text'

let current: HTMLMediaElement | null = null // Two sounds never play together.

/** State of an audio or video element. `seconds` helps with recordings, whose file does not say how long it is. */
export function usePlayer(ref: RefObject<HTMLMediaElement | null>, seconds = 0) {
  const [s, set] = useState({ playing: false, waiting: false, failed: false, started: false, time: 0, length: seconds, rate: 1, volume: 1, muted: false })
  const known = useRef(seconds)
  useEffect(() => { known.current = seconds })
  useEffect(() => {
    const m = ref.current
    if (!m) return
    const read = () => set((o) => ({ ...o, playing: !m.paused && !m.ended, waiting: !m.paused && m.readyState < 3, failed: !!m.error, started: o.started || m.currentTime > 0 || !m.paused, time: m.currentTime, length: Number.isFinite(m.duration) ? m.duration : known.current, rate: m.playbackRate, volume: m.volume, muted: m.muted }))
    const start = () => { if (current && current !== m) current.pause(); current = m; read() }
    const names = ['pause', 'ended', 'timeupdate', 'durationchange', 'ratechange', 'volumechange', 'waiting', 'playing', 'canplay', 'error', 'seeked', 'emptied']
    names.forEach((n) => m.addEventListener(n, read)); m.addEventListener('play', start); read()
    return () => { names.forEach((n) => m.removeEventListener(n, read)); m.removeEventListener('play', start); if (current === m) current = null }
  }, [ref])
  const toggle = useCallback(() => { const m = ref.current; if (!m) return; if (m.paused) { if (m.error) m.load(); m.play().catch(() => {}) } else m.pause() }, [ref]) // A refused play shows through the error event.
  const seek = useCallback((t: number) => { const m = ref.current; if (m) { m.currentTime = Math.max(0, Math.min(t, Number.isFinite(m.duration) ? m.duration : known.current || t)); set((o) => ({ ...o, time: m.currentTime })) } }, [ref])
  return { ...s, toggle, seek }
}
export type Player = ReturnType<typeof usePlayer>

/** The line that shows and moves the place in a sound or a film. With `bars`, the loudness stands in for the line. */
export function Seek({ player: { time, length, seek }, label, bars, marks }: { player: Pick<Player, 'time' | 'length' | 'seek'>; label: string; bars?: number[]; /** Seconds where a chapter starts. */ marks?: number[] }) {
  const text = useText(), at = length ? time / length : 0
  return (
    <Slider.Root className="ds-slider ds-seek" data-bars={bars ? '' : undefined} value={Math.min(time, length || 0)} min={0} max={length || 1} step={0.1} largeStep={10} disabled={!length} onValueChange={(v) => seek(v as number)} thumbAlignment="edge">
      <Slider.Control className="ds-slider-control">
        <Slider.Track className="ds-slider-track">
          {bars ? <span className="ds-sound" aria-hidden="true">{bars.map((b, i) => <i key={i} data-past={(i + 0.5) / bars.length <= at || undefined} style={{ height: `${Math.max(8, Math.round(b * 100))}%` }} />)}</span> : <Slider.Indicator className="ds-slider-fill" />}
          {length > 0 && marks?.filter((m) => m > 0 && m < length).map((m) => <span key={m} className="ds-seek-mark" style={{ left: `${(m / length) * 100}%` }} />)}
          <Slider.Thumb className="ds-slider-thumb" aria-label={label} getAriaValueText={(_f, v) => `${clock(v)} ${text.of} ${clock(length)}`} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  )
}

/** Turns any number of measures into `n` bars, each one the loudest of its part. */
export const toBars = (levels: number[], n: number) => {
  if (!levels.length) return []
  const top = Math.max(...levels, 0.01)
  return Array.from({ length: n }, (_, i) => { const a = Math.floor((i / n) * levels.length), b = Math.max(a + 1, Math.ceil(((i + 1) / n) * levels.length)); return Math.max(...levels.slice(a, b)) / top })
}
const RATES = [1, 1.25, 1.5, 2, 0.75]
export function Rate({ rate, onChange }: { rate: number; onChange: (rate: number) => void }) {
  const text = useText()
  return <button type="button" className="ds-rate" aria-label={`${text.speed}, ${rate}`} onClick={() => onChange(RATES[(RATES.indexOf(rate) + 1) % RATES.length])}>{rate}×</button>
}
