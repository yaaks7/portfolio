'use client'
import { Field } from '@base-ui/react/field'
import { Check, Eye, EyeOff, Search, X } from 'lucide-react'
import { useRef, useState, type ChangeEventHandler, type InputHTMLAttributes, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react'
import { useText } from '../../lib/text'
import { Loader } from '../feedback/loader'
import { FieldShell, type FieldProps } from './field'

export type TextFieldProps = FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, keyof FieldProps | 'prefix' | 'size' | 'style' | 'defaultValue' | 'value' | 'onChange'> & {
  value?: string
  defaultValue?: string
  /** Gets the event of the browser: `(e) => setName(e.target.value)`. SearchField, NumberField, Select and the others get the value itself. */
  onChange?: ChangeEventHandler<HTMLInputElement>
  /** Unit or symbol before the value, such as $. */
  prefix?: ReactNode
  /** Unit after the value, such as kg. */
  suffix?: ReactNode
  /** One small quiet button at the end of the field. */
  action?: ReactNode
  /** An async check is running. */
  checking?: boolean
  size?: 'md' | 'lg'
  ref?: Ref<HTMLInputElement>
}

/**
 * One line of text.
 * @use Names, emails, titles, links. Set `type` and `autoComplete` so that the phone shows the right keyboard.
 * @avoid More than one line: use TextArea. A number: use NumberField. A known list of answers: use Select or Combobox.
 * @example
 * <TextField label="Email" type="email" autoComplete="email" hint="We send the receipt there." />
 * <TextField label="Username" defaultValue="night owl" error="Use letters, numbers and dashes only." />
 * <TextField label="Weight" suffix="kg" inputMode="decimal" optional />
 * <TextField label="Shop name" defaultValue="Corner bakery" checking />
 * <TextField label="Invitation" defaultValue="B7-204" readOnly hint="Set when the account was created." />
 * <TextField label="Company" defaultValue="Not needed for you" disabled />
 */
export function TextField({ label, hint, error, optional, prefix, suffix, action, checking, size = 'md', hideLabel, disabled, name, className, ...input }: TextFieldProps) {
  const text = useText()
  return (
    <FieldShell {...{ label, hint, error, optional, hideLabel, disabled, name, className, size }}>
      <div className="ds-field-box" data-readonly={input.readOnly || undefined}>
        {prefix && <span className="ds-field-fix">{prefix}</span>}
        <Field.Control {...input} className="ds-field-input" />
        {suffix && <span className="ds-field-fix">{suffix}</span>}
        {checking && <span className="ds-field-fix"><Loader /><span className="ds-sr" role="status">{text.checking}</span></span>}
        {action && <span className="ds-field-action">{action}</span>}
      </div>
    </FieldShell>
  )
}

/**
 * Several lines of text. It grows with what is written.
 * @use A message, a description, notes.
 * @avoid Text with bold, lists or titles: use the rich text editor. A message to the agent: use Composer.
 * @example
 * <TextArea label="What happened?" hint="Two or three sentences are enough." maxLength={400} />
 */
export function TextArea({ label, hint, error, optional, hideLabel, disabled, name, className, rows = 3, maxLength, onChange, ...rest }: FieldProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof FieldProps | 'style' | 'value' | 'defaultValue' | 'onChange'> & {
  value?: string
  defaultValue?: string
  /** Gets the event of the browser: `(e) => setNote(e.target.value)`. */
  onChange?: ChangeEventHandler<HTMLTextAreaElement>
  /** Height before anything is written. */
  rows?: number
  /** Stops the text there, and shows the count when it gets close. */
  maxLength?: number
}) {
  const [typed, setTyped] = useState(rest.defaultValue?.length ?? 0)
  const count = rest.value?.length ?? typed
  return (
    <FieldShell {...{ label, hint, error, optional, hideLabel, disabled, name, className }} aside={maxLength && count > maxLength * 0.8 ? <span aria-live="polite">{count} / {maxLength}</span> : undefined}>
      <div className="ds-field-box" data-area data-readonly={rest.readOnly || undefined}>
        <Field.Control render={<textarea {...rest} rows={rows} maxLength={maxLength} style={{ '--rows': rows } as never} />} onChange={(e) => { setTyped(e.target.value.length); onChange?.(e as never) }} className="ds-field-input" />
      </div>
    </FieldShell>
  )
}

/**
 * A field to look for something.
 * @use Filtering what is on the page, or searching a site.
 * @avoid Choosing one answer from a list: use Combobox. Jumping anywhere in the app: use CommandPalette.
 * @example
 * const [q, setQ] = useState('')
 * <SearchField label="Search recipes" value={q} onChange={setQ} />
 */
export function SearchField({ label, value, onChange, placeholder, checking, size, className }: {
  /** Not shown, but read by screen readers. It is also the placeholder. */
  label: string
  value: string
  onChange: (value: string) => void
  /** Replaces the label in the empty field. */
  placeholder?: string
  checking?: boolean
  size?: 'md' | 'lg'
  className?: string
}) {
  const text = useText(), ref = useRef<HTMLInputElement>(null)
  return (
    <TextField
      ref={ref} type="search" label={label} hideLabel placeholder={placeholder ?? label} value={value} size={size} className={className} checking={checking} autoComplete="off" enterKeyHint="search"
      onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape' && value) { e.stopPropagation(); onChange('') } }}
      prefix={<Search size={18} strokeWidth={1.75} aria-hidden="true" />}
      action={value && <button type="button" className="ds-field-btn" aria-label={text.clear} onClick={() => { onChange(''); ref.current?.focus() }}><X /></button>}
    />
  )
}

/**
 * A password, with a button to read what was typed.
 * @use Signing in, or choosing a new password with its rules.
 * @avoid A code received by message: use CodeField.
 * @example
 * <PasswordField label="Password" autoComplete="current-password" />
 * <PasswordField label="New password" autoComplete="new-password" rules={[{ text: '12 characters or more', ok: true }, { text: 'Not one of your old passwords', ok: false }]} />
 */
export function PasswordField({ rules, autoComplete, ...rest }: Omit<TextFieldProps, 'type' | 'action' | 'suffix' | 'prefix' | 'autoComplete'> & {
  /** current-password to sign in, new-password to choose one. Password managers need it. */
  autoComplete: 'current-password' | 'new-password'
  /** Shown while typing. The app decides what is ok. */
  rules?: { text: string; ok: boolean }[]
}) {
  const text = useText(), [seen, setSeen] = useState(false)
  return (
    <TextField
      {...rest} type={seen ? 'text' : 'password'} autoComplete={autoComplete} spellCheck={false} autoCapitalize="none"
      hint={rules ? <span className="ds-rules">{rules.map((r) => <span key={r.text} data-ok={r.ok || undefined}><Check size={14} aria-hidden="true" />{r.text}<span className="ds-sr">, {r.ok ? text.done : text.todo}</span></span>)}</span> : rest.hint}
      action={<button type="button" className="ds-field-btn" aria-label={seen ? text.hide : text.show} aria-pressed={seen} disabled={rest.disabled} onClick={() => setSeen(!seen)}>{seen ? <EyeOff /> : <Eye />}</button>}
    />
  )
}
