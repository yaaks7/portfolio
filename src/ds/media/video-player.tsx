'use client'
import { Captions, CaptionsOff, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { clock } from '../lib/format'
import { useText } from '../lib/text'
import { Rate, Seek, usePlayer } from './parts/player'

/**
 * Plays a film. The controls sit under the picture and stay visible.
 * Keys: Space, the left and right arrows, M for the sound, C for the words, F for the whole screen.
 * @use A lesson, a demo, a clip.
 * @avoid A film that moves alone as a background: it tires the eye and the battery. A film from another site: use its own frame.
 * @example
 * <VideoPlayer src="/harbour.webm" poster="/harbour.jpg" title="The harbour at dawn" captions={[{ src: '/harbour.vtt', lang: 'en', label: 'English' }]} />
 */
export function VideoPlayer({ src, title, poster, captions = [], ratio = '16 / 9', onEnd, onProgress }: {
  src: string
  /** Read by screen readers. */
  title: string
  /** Shown before the first play. */
  poster?: string
  /** WebVTT files. The first one shows from the start. Needed as soon as someone speaks. */
  captions?: { src: string; lang: string; label: string }[]
  ratio?: string
  onEnd?: () => void
  /** Seconds seen, about four times per second. To start again at the same place later. */
  onProgress?: (seconds: number) => void
}) {
  const text = useText(), box = useRef<HTMLDivElement>(null), media = useRef<HTMLVideoElement>(null), p = usePlayer(media), [words, setWords] = useState(true), [full, setFull] = useState(false)
  useEffect(() => { const t = media.current?.textTracks; if (t) for (let i = 0; i < t.length; i++) t[i].mode = words && i === 0 ? 'showing' : 'hidden' }, [words, captions.length])
  useEffect(() => { const f = () => setFull(document.fullscreenElement === box.current); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f) }, [])
  const mute = () => { if (media.current) media.current.muted = !media.current.muted }
  const whole = () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    // An iPhone only opens the film itself, with its own controls.
    if (box.current?.requestFullscreen) void box.current.requestFullscreen().catch(() => {})
    else (media.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void } | null)?.webkitEnterFullscreen?.()
  }
  const key = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const t = e.target as HTMLElement, act = { m: mute, f: whole, c: () => captions.length && setWords(!words), ArrowLeft: () => p.seek(p.time - 5), ArrowRight: () => p.seek(p.time + 5), ' ': p.toggle }[e.key]
    if (!act || (t.matches('input') && e.key.startsWith('Arrow')) || (t.matches('button') && e.key === ' ')) return
    e.preventDefault(); act()
  }
  return (
    <div ref={box} className="ds-video" data-fresh={p.started ? undefined : ''} role="group" aria-label={title} onKeyDown={key}>
      <div className="ds-video-picture" style={full ? undefined : { aspectRatio: ratio }}>
        <video ref={media} src={src} poster={poster} preload="metadata" playsInline crossOrigin={captions.length ? 'anonymous' : undefined} onClick={p.toggle} onEnded={onEnd} onTimeUpdate={() => onProgress?.(media.current?.currentTime ?? 0)} aria-label={title}>{captions.map((c, i) => <track key={c.src} kind="captions" src={c.src} srcLang={c.lang} label={c.label} default={i === 0} />)}</video>
        {p.failed ? <div className="ds-video-failed" role="alert"><p>{text.failed}</p><Button size="sm" onClick={p.toggle}>{text.retry}</Button></div>
          : !p.started && <button type="button" className="ds-video-start" aria-label={`${text.play}, ${title}`} onClick={p.toggle}><Play fill="currentColor" aria-hidden="true" /></button>}
      </div>
      <div className="ds-video-bar">
        <IconButton label={p.playing ? text.pause : text.play} icon={p.playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />} loading={p.playing && p.waiting} onClick={p.toggle} />
        <span className="ds-video-time">{clock(p.time)}</span><Seek player={p} label={text.position} /><span className="ds-video-time" data-end="">{p.length ? clock(p.length) : '–:––'}</span>
        <Rate rate={p.rate} onChange={(r) => { if (media.current) media.current.playbackRate = r }} />
        <IconButton label={p.muted ? text.soundOn : text.soundOff} icon={p.muted ? <VolumeX /> : <Volume2 />} onClick={mute} />
        {captions.length > 0 && <IconButton label={words ? text.wordsOff : text.wordsOn} icon={words ? <Captions /> : <CaptionsOff />} onClick={() => setWords(!words)} />}
        <IconButton label={full ? text.leaveFull : text.fullScreen} icon={full ? <Minimize /> : <Maximize />} onClick={whole} />
      </div>
    </div>
  )
}
