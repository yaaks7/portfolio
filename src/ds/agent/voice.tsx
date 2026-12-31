'use client'
import { Mic, MicOff, X } from 'lucide-react'
import { Suspense, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { ToggleButton } from '../components/actions/toggle-button'
import { later } from '../lib/later'
import { useText } from '../lib/text'
import { AgentFace, type FaceState } from './agent-face'

const VoiceRing = later(() => import('../effects/voice-ring').then((m) => m.VoiceRing), AgentFace)

/**
 * Talking with the agent, the face as the subject.
 * @use A whole phone screen, or a Drawer, while the microphone is on.
 * @avoid A short dictation: put the text in Composer.
 * @example
 * <Voice name="Agent" state="listening" level={0.5} heard="Move my lesson to" onMute={() => {}} onEnd={() => {}} />
 * @example
 * <Voice name="Agent" look="ring" state="speaking" level={0.5} said="Done. Your lesson is on Thursday at six." onMute={() => {}} onEnd={() => {}} />
 */
export function Voice({ name, state, level, heard, said, muted = false, onMute, onEnd, size = 220, values, look = 'face' }: {
  name: string
  state: FaceState
  /** Loudness from 0 to 1. The face or the ring moves with it. It can be the function returned by `useLevel(stream)`. */
  level?: number | (() => number)
  /** What the user says, as it is understood. */
  heard?: ReactNode
  /** What the agent says. Always written too, for people who cannot hear it. */
  said?: ReactNode
  muted?: boolean
  onMute: (muted: boolean) => void
  onEnd: () => void
  size?: number
  /** Numbers drawn into the face. */
  values?: number[]
  /** face: the agent has a character. ring: only a voice. Choose one for the whole product. */
  look?: 'face' | 'ring'
}) {
  const text = useText(), now = muted && state === 'listening' ? 'idle' : state
  return (
    <div className="ds-voice">
      {look === 'ring'
        ? <Suspense fallback={<span style={{ width: size, height: size }} />}><VoiceRing name={name} state={now} level={muted ? 0 : level} size={size} /></Suspense>
        : <AgentFace name={name} state={now} level={muted ? 0 : level} size={size} values={values} />}
      <div className="ds-voice-words" aria-live="polite">{said ? <p className="ds-title-3">{said}</p> : heard ? <p className="ds-title-3" data-heard>{heard}</p> : <p>{text.face[state]}</p>}</div>
      <div className="ds-voice-foot"><ToggleButton size="lg" pressed={muted} onChange={onMute} icon={muted ? <MicOff /> : <Mic />} aria-label={text.mute} /><Button size="lg" icon={<X />} onClick={onEnd}>{text.endCall}</Button></div>
    </div>
  )
}
