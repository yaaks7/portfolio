'use client'
import { Pause, Play, RotateCcw, RotateCw, SkipForward } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Badge } from '../components/data/badge'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { List, ListItem } from '../components/data/list'
import { clock, duration } from '../lib/format'
import { keepFocus } from '../lib/keep-focus'
import { AppLink, useText } from '../lib/text'
import { Rate, Seek, usePlayer } from './parts/player'

export type Track = {
  id: string
  src: string
  title: string
  /** The show, the artist, the course. */
  text?: string
  /** A square picture. */
  cover?: string
  /** Its page. NowPlaying opens it, and shows all the controls when people are on it. */
  href?: string
  /** Length in seconds, shown until the file says it. */
  seconds?: number
  /** Before the real files are there: a short sound stands for this one. It repeats until `seconds`, and everything counts as if it were the real one. */
  sample?: boolean
  /** In order. `at` is in seconds. */
  chapters?: { at: number; title: string }[]
}
type State = ReturnType<typeof usePlayer> & {
  /** What is in the player, playing or not. */
  track?: Track
  /** The chapter that plays. */
  chapter?: { at: number; title: string }
  /** Starts something, at `at` seconds. Without `at`, what is in the player goes on and anything else starts from zero: give the place you saved. */
  play: (track: Track, at?: number) => void
  /** Empties the player: NowPlaying goes away. */
  close: () => void
}
const Now = createContext<(State & { setRate: (r: number) => void; heard: boolean }) | null>(null), What = createContext<Pick<State, 'track' | 'playing' | 'play' | 'toggle' | 'close'> | null>(null)

/**
 * Keeps one sound going while people change page. Put it once, around the app, outside the pages.
 * @use Podcasts, music, courses to listen to. Read and drive it from any page with `useNowPlaying`.
 * @avoid One sound that belongs to one page: use AudioPlayer.
 * @example
 * const tide = { id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', text: 'Low Water', cover: '/harbour.jpg', chapters: [{ at: 0, title: 'The first boat' }, { at: 4, title: 'The pilot' }] }
 * <PlayerProvider start={{ track: tide, at: 2 }}>
 *   <Chapters track={tide} />
 *   <NowPlaying />
 * </PlayerProvider>
 */
export function PlayerProvider({ start, onProgress, onEnd, children }: {
  /** What was playing last time and where, in seconds. It waits in the player, silent. When it comes from a server, it is taken once, when it arrives. */
  start?: { track: Track; at: number }
  /** Every five seconds, after a jump, at each pause, when another sound starts, at `close()` and when the page closes. Time listened is the step since the last call, when it is under ten seconds: a longer one is a jump. Save the place at once, inside this function: an effect of React would come too late when the page closes. */
  onProgress?: (track: Track, seconds: number) => void
  /** At the end. `play(next)` goes on by itself: for the songs of an album. For episodes, in this order: `close()`, which saves the place once more, mark it as finished, then offer the next one with `notify`. */
  onEnd?: (track: Track, player: Pick<State, 'play' | 'close'>) => void
  children: ReactNode
}) {
  const media = useRef<HTMLAudioElement>(null), [track, setTrack] = useState<Track>(), [ahead, setAhead] = useState<number>()
  const p = usePlayer(media, track?.seconds), [heard, setHeard] = useState(false), whole = track?.sample ? track.seconds : undefined, [before, setBefore] = useState(0) // Seconds of the sample already repeated.
  const time = ahead ?? Math.min(before + p.time, whole ?? Infinity), length = whole ?? (p.length || track?.seconds || 0)
  if (p.playing && !heard) setHeard(true)
  const wait = useRef<number | undefined>(undefined), taken = useRef(false), saved = useRef(0), last = useRef({ track, time, onProgress })
  useEffect(() => { last.current = { track, time, onProgress } })

  // A browser forgets a place given before it knows the file: it is kept here until then.
  const place = useCallback((at: number) => { const m = media.current!; if (m.readyState > 0) { const once = last.current.track?.sample && Number.isFinite(m.duration) ? Math.floor(at / m.duration) * m.duration : 0; setBefore(once); m.currentTime = at - once; wait.current = undefined; setAhead(undefined) } else { wait.current = at; setAhead(at) } }, [])
  const load = useCallback((t: Track, at: number) => { const m = media.current!; m.defaultPlaybackRate = m.playbackRate; m.src = t.src; setTrack(t); setBefore(0); saved.current = at; place(at) }, [place])
  const save = useCallback(() => { const { track: t, time: at, onProgress: tell } = last.current; if (t) { saved.current = at; tell?.(t, at) } }, [])
  const toggle = p.toggle
  const play = useCallback((t: Track, at?: number) => {
    const m = media.current!
    if (last.current.track?.id !== t.id) { if (last.current.track && last.current.time > 0) save(); load(t, at ?? 0) } else if (at !== undefined) place(at)
    if (m.paused) toggle()
  }, [load, place, save, toggle])
  const seek = useCallback((at: number) => place(Math.max(0, length ? Math.min(at, length) : at)), [place, length])
  const close = useCallback(() => { const m = media.current!; m.pause(); save(); m.removeAttribute('src'); m.load(); setTrack(undefined); setAhead(undefined) }, [save])

  useEffect(() => { if (start && !taken.current && !last.current.track) { taken.current = true; load(start.track, start.at) } }, [start, load])
  useEffect(() => { if (p.playing && Math.abs(time - saved.current) >= 5) save() }, [time, p.playing, save])
  useEffect(() => { addEventListener('pagehide', save); return () => removeEventListener('pagehide', save) }, [save])
  // The lock screen of a phone and the keys of a headset.
  const { playing } = p, at = useRef(time)
  useEffect(() => { at.current = time })
  useEffect(() => {
    const s = 'mediaSession' in navigator ? navigator.mediaSession : null
    if (!s || !track || !playing) return
    s.metadata = new MediaMetadata({ title: track.title, artist: track.text, artwork: track.cover ? [{ src: track.cover }] : [] })
    const on = (name: MediaSessionAction, run: (d: MediaSessionActionDetails) => void) => { try { s.setActionHandler(name, run) } catch { /* This browser does not have that key. */ } }
    on('play', toggle); on('pause', toggle); on('seekbackward', () => seek(at.current - 15)); on('seekforward', () => seek(at.current + 15)); on('seekto', (d) => { if (d.seekTime !== undefined) seek(d.seekTime) })
  }, [track, playing, toggle, seek])

  const chapter = track?.chapters?.filter((c) => c.at <= time + 0.05).at(-1)
  const setRate = useCallback((r: number) => { const m = media.current!; m.playbackRate = r; m.defaultPlaybackRate = r }, [])
  const value = useMemo(() => ({ ...p, time, length, track, chapter, play, seek, close, setRate, heard }), [heard, p.playing, p.waiting, p.failed, p.started, p.rate, p.volume, p.muted, time, length, track, chapter, play, seek, close, setRate]) // eslint-disable-line react-hooks/exhaustive-deps
  const what = useMemo(() => ({ track, playing, play, toggle, close }), [track, playing, play, toggle, close])
  return (
    <Now.Provider value={value}>
      <What.Provider value={what}>{children}</What.Provider>
      <audio ref={media} preload="metadata" onLoadedMetadata={() => { if (wait.current !== undefined) place(wait.current) }} onPause={save} onEnded={(e) => {
        if (!track) return
        const m = e.currentTarget, next = before + m.duration
        if (whole && next < whole) { setBefore(next); m.currentTime = 0; m.play().catch(() => {}) } else onEnd?.(track, { play, close })
      }} />
    </Now.Provider>
  )
}

/** What plays, and what to do with it: `track`, `playing`, `failed`, `time`, `length`, `chapter`, `play(track, at)`, `toggle()`, `seek(seconds)`, `close()`. It changes four times a second: read it in the small component that shows the time. Anywhere else, `usePlaying`. */
export function useNowPlaying(): State {
  const now = useContext(Now)
  if (!now) throw new Error('useNowPlaying needs PlayerProvider around the app')
  return now
}

/** Only `track`, `playing`, `play(track, at)`, `toggle()` and `close()`. For a page or a list: it changes when something starts or stops, not with the time. */
export function usePlaying() {
  const what = useContext(What)
  if (!what) throw new Error('usePlaying needs PlayerProvider around the app')
  return what
}

/**
 * The player that stays at the bottom of every page. On the page of what plays, it opens in full by itself.
 * @use In `dock` of AppShell, inside a PlayerProvider. It shows nothing while the player is empty.
 * @avoid In a page: use AudioPlayer, or Chapters for the list.
 * @example
 * <PlayerProvider start={{ track: { id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', text: 'Low Water', cover: '/harbour.jpg', href: '/episodes/tide', seconds: 2520, sample: true }, at: 1260 }}>
 *   <NowPlaying current="/today" />
 * </PlayerProvider>
 * @example
 * <PlayerProvider start={{ track: { id: 'pilot', src: '/voice.mp3', title: 'The pilot', href: '/episodes/pilot', chapters: [{ at: 0, title: 'The ladder' }, { at: 5, title: 'The channel' }] }, at: 3 }}>
 *   <NowPlaying current="/episodes/pilot" />
 * </PlayerProvider>
 */
export function NowPlaying({ current, resume, skip = 15 }: {
  /** The real address on screen, such as "/episodes/tide", also when `current` of AppShell is the one of a list. When it is the `href` of what plays, all the controls show: the line to move in the sound, the speed, the next chapter. */
  current?: string
  /** Address of the page that has its own "Resume", such as the home. On that page only, the small player waits until something has played, so that the page does not say the same thing twice. */
  resume?: string
  /** Seconds of the two skip buttons. 0 removes them, for music. */
  skip?: number
}) {
  const text = useText(), now = useContext(Now)
  if (!now) throw new Error('NowPlaying needs PlayerProvider around the app')
  const { track, playing, waiting, failed, time, length, chapter, toggle, seek, rate, setRate, heard } = now
  if (!track || (!heard && resume !== undefined && resume === current)) return null
  const full = !!track.href && track.href === current, next = track.chapters?.find((c) => c.at > time + 0.05)
  const back = skip > 0 && <IconButton label={text.backward(skip)} icon={<RotateCcw />} onClick={() => seek(time - skip)} />
  const forth = skip > 0 && <IconButton label={text.forward(skip)} icon={<RotateCw />} onClick={() => seek(time + skip)} />
  const main = <Button variant={full ? 'primary' : 'secondary'} icon={playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />} loading={playing && waiting} aria-label={playing ? text.pause : text.play} onClick={toggle} />
  const wrong = failed && <p className="ds-media-failed" role="alert">{text.failed}. <button type="button" className="ds-link" onClick={toggle}>{text.retry}</button></p>
  if (full) return (
    <section ref={keepFocus} className="ds-now" data-full="" aria-label={track.title}>
      <div className="ds-now-seek"><span>{clock(time)}</span><Seek player={{ ...now, time, length, seek }} label={text.position} marks={track.chapters?.map((c) => c.at)} /><span>{length ? clock(length) : '–:––'}</span></div>
      <div className="ds-now-keys"><Rate rate={rate} onChange={setRate} /><div>{back}{main}{forth}</div>{track.chapters ? <IconButton keepFocus label={next ? `${text.nextChapter}, ${next.title}` : text.nextChapter} icon={<SkipForward />} disabled={!next} onClick={() => next && seek(next.at)} /> : <span />}</div>
      {wrong}
    </section>
  )
  const left = length ? text.timeLeft(duration(Math.max(1, (length - time) / 60))) : ''
  return (
    <section ref={keepFocus} className="ds-now" aria-label={track.title}>
      <div className="ds-now-line" aria-hidden="true"><i style={{ width: `${length ? Math.min(100, (time / length) * 100) : 0}%` }} /></div>
      {track.cover && <img src={track.cover} alt="" />}
      <div className="ds-now-words"><p>{track.href ? <AppLink href={track.href} className="ds-now-link">{track.title}</AppLink> : track.title}</p>{wrong || <p>{[left, chapter?.title ?? track.text].filter(Boolean).join(', ')}</p>}</div>
      <div className="ds-now-keys">{back}{main}{forth}</div>
    </section>
  )
}

/**
 * The parts of a sound. The one that plays is marked, and a press on another starts there.
 * @use On the page of an episode, inside a PlayerProvider.
 * @avoid The lessons of a course: use CourseOutline.
 * @example
 * <PlayerProvider><Chapters track={{ id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', chapters: [{ at: 0, title: 'The first boat' }, { at: 4, title: 'The pilot' }, { at: 7, title: 'Home' }] }} /></PlayerProvider>
 */
export function Chapters({ track, title }: { track: Track; /** Shown above. Leave it out in a Section that already says it. */ title?: string }) {
  const text = useText(), now = useNowPlaying(), here = now.track?.id === track.id ? now.chapter : undefined
  return <List label={text.chapters} title={title}>{(track.chapters ?? []).map((c) => <ListItem key={c.at} title={c.title} current={c.at === here?.at} onClick={() => now.play(track, c.at)} aside={<span className="ds-now-at">{c.at === here?.at && <Badge tone="accent">{text.now}</Badge>}{clock(c.at)}</span>} />)}</List>
}
