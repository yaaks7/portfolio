'use client'
import { CircleAlert, Pencil } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { useText } from '../../lib/text'

/**
 * A text that turns into a field when it is pressed. Enter saves, Escape gives the old text back.
 * @use Renaming a title, a file, a column where it is shown. Put it inside the heading: it takes its type.
 * @avoid A form with several values: use TextField. A long text: use TextArea in a Dialog.
 * @example
 * const [name, setName] = useState('Trading desk')
 * <h2 className="ds-title-2"><InlineEdit label="Name of the project" value={name} onChange={setName} /></h2>
 * @example
 * <InlineEdit label="Name of the file" value="kelly.py" onChange={() => {}} check={(v) => (v.includes(' ') ? 'A file name has no space.' : undefined)} />
 */
export function InlineEdit({ label, value, onChange, check, placeholder, disabled }: {
  /** What is being renamed. Read by screen readers. */
  label: string
  value: string
  /** Called with the new text. Return a promise when it is saved elsewhere: if it fails, the field opens again. */
  onChange: (value: string) => void | Promise<unknown>
  /** Says what is wrong, or nothing. An empty text is never accepted. */
  check?: (value: string) => string | undefined
  /** Shown when there is no text yet. */
  placeholder?: string
  disabled?: boolean
}) {
  const text = useText(), id = useId(), press = useRef<HTMLButtonElement>(null), over = useRef(false)
  const [draft, setDraft] = useState<string | null>(null), [error, setError] = useState<string>(), [kept, setKept] = useState<string | null>(null)
  const open = () => { over.current = false; setDraft(value); setError(undefined) }
  const close = (back: boolean) => { over.current = true; setDraft(null); setError(undefined); if (back) requestAnimationFrame(() => press.current?.focus()) }
  const save = async (back: boolean) => {
    if (over.current || draft === null) return
    const next = draft.trim()
    if (!next || next === value) return close(back)
    const wrong = check?.(next)
    if (wrong) return setError(wrong)
    close(back)
    const wait = onChange(next)
    if (!wait) return
    setKept(next)
    try { await wait } catch { over.current = false; setDraft(next); setError(text.saveFailed) } finally { setKept(null) }
  }
  if (draft === null) return (
    <button ref={press} type="button" className="ds-inline" onClick={open} disabled={disabled} aria-busy={kept !== null || undefined}>
      <span data-empty={(kept ?? value) ? undefined : ''}>{(kept ?? value) || placeholder || label}</span><span className="ds-sr">, {text.edit}</span><Pencil aria-hidden="true" />
    </button>
  )
  return (
    <span className="ds-inline-edit">
      <input autoFocus className="ds-inline-input" size={Math.max(4, draft.length)} value={draft} aria-label={label} aria-invalid={!!error || undefined} aria-describedby={error && id} placeholder={placeholder}
        onFocus={(e) => e.target.select()} onChange={(e) => { setDraft(e.target.value); setError(undefined) }} onBlur={() => save(false)}
        onKeyDown={(e) => { if (e.nativeEvent.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); save(true) } if (e.key === 'Escape') { e.stopPropagation(); close(true) } }} />
      {error && <span id={id} role="alert" className="ds-inline-error"><CircleAlert size={16} aria-hidden="true" />{error}</span>}
    </span>
  )
}
