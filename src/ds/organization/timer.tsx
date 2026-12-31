'use client'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { useText } from '../lib/text'

const clock = (s: number) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}` }

/**
 * Counts down a length of time, or counts up when it has none.
 * @use A session of work, a break, the time of an exercise.
 * @avoid A date to come: write it, or use Stat. How long a task of the app takes: use Progress.
 * @example
 * <Timer label="Reading" seconds={1500} />
 * @example
 * <Timer label="Time spent" />
 */
export function Timer({ label, seconds, start, onEnd, onChange }: {
  /** What the time is for. */
  label: string
  /** Leave it out to count up. */
  seconds?: number
  /** Starts by itself. */
  start?: boolean
  /** The countdown reaches zero. */
  onEnd?: () => void
  /** Every second, with the seconds spent. */
  onChange?: (spent: number) => void
}) {
  const text = useText(), [on, setOn] = useState(!!start), [spent, setSpent] = useState(0), since = useRef(0), calls = useRef({ onEnd, onChange })
  useEffect(() => { calls.current = { onEnd, onChange } })
  // Reads the real clock, because a hidden tab slows its timers down.
  useEffect(() => {
    if (!on) return
    since.current = Date.now() - spent * 1000
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - since.current) / 1000), n = seconds === undefined ? s : Math.min(s, seconds)
      setSpent((was) => { if (was !== n) queueMicrotask(() => calls.current.onChange?.(n)); return n })
      if (n === seconds) { setOn(false); calls.current.onEnd?.() }
    }, 200)
    return () => clearInterval(t)
  }, [on, seconds]) // eslint-disable-line react-hooks/exhaustive-deps
  const over = seconds !== undefined && spent >= seconds, shown = clock(seconds === undefined ? spent : seconds - spent), reset = () => { setOn(false); setSpent(0) }
  return (
    <div className="ds-timer" role="group" aria-label={label} data-over={over || undefined}>
      <span className="ds-timer-label">{label}</span>
      <span className="ds-timer-time ds-title-1" role="timer" aria-label={shown}>{shown}</span>
      {seconds !== undefined && <span className="ds-timer-line" aria-hidden="true"><i style={{ scale: `${Math.min(1, spent / seconds)} 1` }} /></span>}
      <div className="ds-timer-actions">
        {over ? <Button variant="primary" icon={<RotateCcw />} onClick={() => { reset(); setOn(true) }}>{text.reset}</Button> : <Button variant={on ? 'secondary' : 'primary'} icon={on ? <Pause /> : <Play />} onClick={() => setOn(!on)}>{on ? text.pause : spent ? text.resume : text.begin}</Button>}
        {!over && spent > 0 && <IconButton label={text.reset} icon={<RotateCcw />} onClick={reset} />}
      </div>
      <span className="ds-sr" aria-live="assertive">{over && text.timeUp}</span>
    </div>
  )
}
