'use client'
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { clock } from '../lib/format'
import { useText } from '../lib/text'
import { Rate, Seek, usePlayer } from './parts/player'

/**
 * Plays a sound that has a title: a podcast, a piece of music, a lesson to listen to.
 * @use Anything longer than a minute. Starting one stops the other sounds of the page.
 * @avoid Something that must go on when people change page: use NowPlaying. A message someone recorded: use VoiceMessage. A film: use VideoPlayer.
 * @example
 * <AudioPlayer src="/voice.mp3" title="The harbour before dawn" text="Episode 12" cover="/harbour.jpg" />
 */
export function AudioPlayer({ src, title, text: words, cover, skip = 15, onEnd }: {
  src: string
  title: string
  /** Who speaks or plays, the episode, the date. */
  text?: ReactNode
  /** A square picture. */
  cover?: string
  /** Seconds of the two skip buttons. 0 removes them, for music. */
  skip?: number
  onEnd?: () => void
}) {
  const text = useText(), media = useRef<HTMLAudioElement>(null), p = usePlayer(media)
  return (
    <section className="ds-audio" aria-label={title}>
      <audio ref={media} src={src} preload="metadata" onEnded={onEnd} />
      {cover && <img src={cover} alt="" />}
      <div className="ds-audio-words"><p className="ds-title-4">{title}</p>{words && <p>{words}</p>}</div>
      <div className="ds-audio-keys">
        {skip > 0 && <IconButton label={text.backward(skip)} icon={<RotateCcw />} onClick={() => p.seek(p.time - skip)} />}
        <Button variant="primary" icon={p.playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />} loading={p.playing && p.waiting} aria-label={p.playing ? text.pause : text.play} onClick={p.toggle} />
        {skip > 0 && <IconButton label={text.forward(skip)} icon={<RotateCw />} onClick={() => p.seek(p.time + skip)} />}
      </div>
      <div className="ds-audio-line"><span>{clock(p.time)}</span><Seek player={p} label={text.position} /><span>{p.length ? clock(p.length) : '–:––'}</span><Rate rate={p.rate} onChange={(r) => { if (media.current) media.current.playbackRate = r }} /></div>
      {p.failed && <p className="ds-media-failed" role="alert">{text.failed}. <button type="button" className="ds-link" onClick={p.toggle}>{text.retry}</button></p>}
    </section>
  )
}
