'use client'
import { Mic, Pause, Play, Send, Square, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { clock } from '../lib/format'
import { useText } from '../lib/text'
import { useLevel } from '../lib/use-level'
import { Rate, Seek, toBars, usePlayer } from './parts/player'

/**
 * A recorded voice, to listen to. The bars are its loudness.
 * @use Inside a message, a comment, a note.
 * @avoid A long sound with a title: use AudioPlayer. The agent speaking: use Voice.
 * @example
 * <VoiceMessage src="/voice.mp3" seconds={9} levels={[.1, .5, .8, .4, .7, .9, .3, .1, .4, .8, .6, .9, .5, .2, .1, .6, .9, .7, .4, .8, .3, .1, .5, .7, .9, .4, .6, .2]} />
 */
export function VoiceMessage({ src, seconds, levels }: {
  src: string
  /** Length, shown before the file is loaded. VoiceRecorder gives it. */
  seconds?: number
  /** Loudness over time, from 0 to 1. VoiceRecorder gives it. Without it, a plain line. */
  levels?: number[]
}) {
  const text = useText(), media = useRef<HTMLAudioElement>(null), p = usePlayer(media, seconds), bars = useMemo(() => (levels?.length ? toBars(levels, 36) : undefined), [levels])
  return (
    <div className="ds-voice-note" role="group" aria-label={text.voiceMessage}>
      <audio ref={media} src={src} preload={seconds ? 'none' : 'metadata'} />
      <Button size="sm" variant="primary" icon={p.playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />} aria-label={p.playing ? text.pause : text.play} onClick={p.toggle} />
      <Seek player={p} label={text.position} bars={bars} />
      {p.failed ? <span className="ds-media-failed" role="alert">{text.failed}</span> : p.started ? <><span className="ds-voice-time">{clock(p.time)}</span><Rate rate={p.rate} onChange={(r) => { if (media.current) media.current.playbackRate = r }} /></> : <span className="ds-voice-time">{clock(p.length)}</span>}
    </div>
  )
}

export type Recording = { blob: Blob; seconds: number; /** Loudness, ten measures per second. */ levels: number[] }

/**
 * Records a voice, lets the person listen, then send or throw away.
 * The browser asks for the microphone at the first press. It needs a page in https.
 * @use A voice note, an answer to say aloud. MessageField already has one.
 * @avoid Talking with the agent: use Voice. Turning speech into text: use Composer with `listening`.
 * @example
 * <VoiceRecorder onSend={(r) => console.log(r.seconds, r.blob.size)} />
 */
export function VoiceRecorder({ onSend, onCancel, now, max = 300 }: {
  /** The sound, its length and its bars. Send `blob` to the server, keep the rest for VoiceMessage. */
  onSend: (recording: Recording) => void
  /** Called when the person throws it away. */
  onCancel?: () => void
  /** Starts at once, when a button of the page was the first press. */
  now?: boolean
  /** Seconds. It stops by itself. */
  max?: number
}) {
  const text = useText(), [stream, setStream] = useState<MediaStream | null>(null), [error, setError] = useState<string>(), [levels, setLevels] = useState<number[]>([]), [done, setDone] = useState<Recording & { url: string }>(), level = useLevel(stream)
  const recorder = useRef<MediaRecorder | null>(null), live = useRef(true), box = useRef<HTMLDivElement>(null)
  const stop = () => { if (recorder.current?.state === 'recording') recorder.current.stop() }
  const start = useCallback(async () => {
    setError(undefined); setLevels([]); setDone(undefined)
    let s: MediaStream
    try { s = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch (e) { if (live.current) setError((e as Error).name === 'NotAllowedError' ? 'denied' : 'none'); return }
    if (!live.current) return s.getTracks().forEach((t) => t.stop())
    setStream(s)
  }, [])
  useEffect(() => { live.current = true; if (now) void start(); return () => { live.current = false } }, [now, start])
  useEffect(() => {
    if (!stream) return
    const r = new MediaRecorder(stream), parts: Blob[] = [], heard: number[] = [], from = performance.now()
    recorder.current = r
    const timer = setInterval(() => { heard.push(level()); setLevels(heard.slice()); if ((performance.now() - from) / 1000 >= max) r.stop() }, 100)
    r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
    r.onstop = () => {
      clearInterval(timer); stream.getTracks().forEach((t) => t.stop())
      if (!live.current) return
      const blob = new Blob(parts, { type: r.mimeType })
      setStream(null); setDone({ blob, seconds: Math.max(1, Math.round((performance.now() - from) / 1000)), levels: heard, url: URL.createObjectURL(blob) })
    }
    r.start()
    return () => { clearInterval(timer); if (r.state === 'recording') r.stop() }
  }, [stream, level, max])
  const url = done?.url
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  // The button that was pressed is gone, so the focus goes to the next one to press.
  const state = stream ? 'on' : done ? 'done' : 'off', was = useRef(state)
  useEffect(() => { if (was.current !== state) box.current?.querySelector<HTMLElement>('[data-next]')?.focus(); was.current = state }, [state])
  const drop = () => { setDone(undefined); setLevels([]); onCancel?.() }
  return (
    <div ref={box} className="ds-recorder" data-state={state}>
      {stream ? <>
        <i className="ds-recorder-dot" aria-hidden="true" />
        <span className="ds-voice-time" role="timer">{clock(levels.length / 10)}</span>
        <span className="ds-sound" data-live="" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} data-past="" style={{ height: `${Math.max(8, Math.round((levels[levels.length - 36 + i] ?? 0) * 100))}%` }} />)}</span>
        <Button size="sm" variant="primary" data-next="" icon={<Square fill="currentColor" />} aria-label={text.stop} onClick={stop} />
      </> : done ? <>
        <IconButton size="sm" label={text.throwAway} icon={<Trash2 />} onClick={drop} />
        <VoiceMessage src={done.url} seconds={done.seconds} levels={done.levels} />
        <Button size="sm" variant="primary" data-next="" icon={<Send />} aria-label={text.send} onClick={() => { const { url: _, ...r } = done; onSend(r); setDone(undefined) }} />
      </> : error ? <>
        <p className="ds-media-failed" role="alert">{error === 'denied' ? text.micDenied : text.micNone}</p><Button size="sm" onClick={start}>{text.retry}</Button>{onCancel && <Button size="sm" variant="quiet" onClick={drop}>{text.cancel}</Button>}
      </> : <Button data-next="" icon={<Mic />} onClick={start}>{text.record}</Button>}
      <span className="ds-sr" role="status">{stream ? text.recording : ''}</span>
    </div>
  )
}
