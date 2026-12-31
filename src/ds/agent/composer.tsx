'use client'
import { ArrowUp, FileText, Mic, Paperclip, Square, X } from 'lucide-react'
import { Suspense, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { IconButton } from '../components/actions/icon-button'
import { Button } from '../components/actions/button'
import { fileSize } from '../lib/format'
import { later } from '../lib/later'
import { useLocale, useText } from '../lib/text'

const EdgeCanvas = later(() => import('../effects/edge-light').then((m) => m.EdgeCanvas))

/**
 * Where the user writes to the agent. Enter sends, Shift and Enter goes to the next line.
 * @use At the bottom of a Conversation, or alone as the way into a phone screen.
 * @avoid A message to a person: use MessageField. A comment: use Comments. A search: use SearchField.
 * @example
 * <Composer onSend={(m) => console.log(m)} onSpeak={() => {}} onFiles={() => {}} placeholder="Ask about your week" />
 * @example
 * <Composer onSend={() => {}} busy onStop={() => {}} />
 * @example
 * const [listening, setListening] = useState(false)
 * <Composer onSend={() => {}} onSpeak={() => setListening(!listening)} listening={listening} level={() => 0.4 + 0.35 * Math.sin(performance.now() / 210) * Math.sin(performance.now() / 530)} placeholder="Press the microphone" />
 */
export function Composer({ onSend, onSpeak, onFiles, onStop, busy, listening, level, light = true, placeholder, disabled, value, onChange, tools, accept }: {
  onSend: (message: string) => void
  /** Shows a microphone while the field is empty. Called again to stop, while `listening`. */
  onSpeak?: () => void
  /** Shows a paper clip. Called with every file kept, each time the list changes. */
  onFiles?: (files: File[]) => void
  /** Called by the square button while the agent works. */
  onStop?: () => void
  /** The agent is answering. The user can still write. */
  busy?: boolean
  /** The microphone is on. The light rises with `level`, and the microphone button becomes a stop button. */
  listening?: boolean
  /** Loudness from 0 to 1, or the function returned by `useLevel(stream)`. */
  level?: number | (() => number)
  /** Light runs along the border when `busy` lasts more than three seconds. false when another effect is already on screen. */
  light?: boolean
  placeholder?: string
  disabled?: boolean
  /** To fill it from outside, with a suggestion for instance. */
  value?: string
  onChange?: (value: string) => void
  /** Small controls on the left: model, mode. */
  tools?: ReactNode
  /** Files accepted, such as `image/*,.pdf`. */
  accept?: string
}) {
  const text = useText(), locale = useLocale(), [own, setOwn] = useState(''), [files, setFiles] = useState<File[]>([]), field = useRef<HTMLTextAreaElement>(null), input = useRef<HTMLInputElement>(null)
  // Once it has served, the light stays mounted, so that it can go out slowly.
  const [lit, setLit] = useState(false)
  if (light && (busy || listening) && !lit) setLit(true)
  const now = value ?? own, set = (v: string) => { setOwn(v); onChange?.(v) }, keep = (f: File[]) => { setFiles(f); onFiles?.(f) }, full = now.trim() !== '' || files.length > 0
  const send = () => { if (!full || busy || disabled) return; onSend(now.trim()); set(''); keep([]); field.current?.focus() }
  const key = (e: KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send() } }
  return (
    <form className="ds-composer" onSubmit={(e) => { e.preventDefault(); send() }} data-disabled={disabled || undefined}>
      {light && lit && <Suspense><EdgeCanvas active={busy} level={listening ? (level ?? 0) : undefined} /></Suspense>}
      {files.length > 0 && <ul className="ds-composer-files ds-list-reset">{files.map((f, i) => <li key={i} className="ds-chip"><FileText aria-hidden="true" size={16} /><span className="ds-truncate">{f.name}</span><small>{fileSize(f.size, { locale })}</small><button type="button" className="ds-field-btn" aria-label={`${text.remove} ${f.name}`} onClick={() => keep(files.filter((_, k) => k !== i))}><X /></button></li>)}</ul>}
      <textarea ref={field} rows={1} value={now} onChange={(e) => set(e.target.value)} onKeyDown={key} placeholder={placeholder ?? text.write} aria-label={placeholder ?? text.write} title={text.enterToSend} disabled={disabled} />
      <div className="ds-composer-bar">
        {onFiles && <><IconButton size="sm" label={text.attach} icon={<Paperclip />} disabled={disabled} onClick={() => input.current?.click()} /><input ref={input} type="file" multiple hidden accept={accept} onChange={(e) => { keep([...files, ...(e.target.files ?? [])]); e.target.value = '' }} /></>}
        {tools}
        <span className="ds-composer-end">
          {busy || listening ? <Button size="sm" variant="primary" icon={<Square fill="currentColor" />} aria-label={text.stop} onClick={listening ? onSpeak : onStop} />
            : !full && onSpeak ? <Button size="sm" variant="primary" icon={<Mic />} aria-label={text.speak} disabled={disabled} onClick={onSpeak} />
            : <Button size="sm" variant="primary" type="submit" icon={<ArrowUp />} aria-label={text.send} disabled={!full || disabled} />}
        </span>
      </div>
    </form>
  )
}

/**
 * Things to ask, ready to press.
 * @use An empty conversation, or after an answer when the next step is clear. Three or four at most.
 * @avoid Choices the agent needs an answer to: use Approval or RadioGroup.
 * @example
 * <Suggestions items={['Plan my week', 'What did I miss yesterday?', 'Quiz me on Kelly']} onPick={() => {}} />
 */
export function Suggestions({ items, center, onPick }: {
  /** Written as the user would say them. */
  items: string[]
  /** Under a large face, whose text is in the middle. */
  center?: boolean
  onPick: (item: string) => void
}) {
  const text = useText()
  return <ul className="ds-asks ds-list-reset" data-center={center || undefined} aria-label={text.suggestions}>{items.map((s) => <li key={s}><button type="button" className="ds-ask" onClick={() => onPick(s)}>{s}</button></li>)}</ul>
}
