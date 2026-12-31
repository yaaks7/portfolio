'use client'
import { useState, type ReactNode } from 'react'
import { Composer } from '../agent/composer'
import { VoiceRecorder, type Recording } from '../media/voice-message'

/**
 * Where someone writes to someone else: a text, files, a voice.
 * @use In `footer` of MessageThread.
 * @avoid Writing to the agent: use Composer. A remark under a post: Comments has its own field.
 * @example
 * <MessageField onSend={() => {}} onFiles={() => {}} onVoice={() => {}} placeholder="Message Robin" />
 */
export function MessageField({ onSend, onFiles, onVoice, tools, placeholder, disabled, value, onChange, accept }: {
  onSend: (text: string) => void
  /** Shows a paper clip. Called with every file kept, each time the list changes. */
  onFiles?: (files: File[]) => void
  /** Shows a microphone while the field is empty. */
  onVoice?: (recording: Recording) => void
  /** One or two more buttons next to the paper clip: `<IconButton size="sm" label="Add a photo" icon={<Camera />} />`. When the icon alone would not be understood, one `Button size="sm" variant="quiet"` with a word. */
  tools?: ReactNode
  placeholder?: string
  /** The other person left, or the sale is over. Say why in the placeholder. */
  disabled?: boolean
  value?: string
  onChange?: (value: string) => void
  /** Files accepted, such as `image/*,.pdf`. */
  accept?: string
}) {
  const [voice, setVoice] = useState(false)
  if (voice) return <VoiceRecorder now onSend={(r) => { setVoice(false); onVoice?.(r) }} onCancel={() => setVoice(false)} />
  return <Composer light={false} onSend={onSend} onFiles={onFiles} tools={tools} onSpeak={onVoice && (() => setVoice(true))} placeholder={placeholder} disabled={disabled} value={value} onChange={onChange} accept={accept} />
}
