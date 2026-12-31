'use client'
import { NumberField as Base } from '@base-ui/react/number-field'
import { Minus, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocale, useText } from '../../lib/text'
import { FieldShell, type FieldProps } from './field'

// Without this, a form refuses 5.25 when a press adds 0.5.
const anyStep = (el: HTMLInputElement | null) => { if (el) el.step = 'any' }

/**
 * A number, with buttons to go up and down.
 * @use Quantities, amounts, ages, settings.
 * @avoid Phone numbers, postcodes, card numbers: they are text, use TextField with inputMode="numeric". An answer that can be a fraction, such as 8/9: use TextField, this one keeps the digits only. A rough value on a scale: use Slider.
 * @example
 * const [n, setN] = useState<number | null>(2)
 * <NumberField label="Guests" value={n} onChange={setN} min={1} max={12} />
 * <NumberField label="Budget" defaultValue={1200} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
 */
export function NumberField({ value, defaultValue, onChange, min, max, step = 1, format, suffix, buttons = true, ...field }: FieldProps & {
  value?: number | null
  defaultValue?: number
  /** Gives null when the field is empty. */
  onChange?: (value: number | null) => void
  min?: number
  max?: number
  /** What one press adds. People can still type any value between two steps. */
  step?: number
  /** Same options as Intl.NumberFormat: currency, percent, decimals. */
  format?: Intl.NumberFormatOptions
  /** Unit after the number, such as min. */
  suffix?: ReactNode
  /** Turn it off when people type big numbers and never step. */
  buttons?: boolean
}) {
  const text = useText(), locale = useLocale()
  return (
    <FieldShell {...field}>
      <Base.Root value={value} defaultValue={defaultValue} onValueChange={(v) => onChange?.(v)} min={min} max={max} step={step} format={format} locale={locale} inputRef={anyStep} disabled={field.disabled}>
        <Base.Group className="ds-field-box" data-steps={buttons || undefined}>
          {buttons && <Base.Decrement className="ds-field-step" aria-label={text.decrease}><Minus /></Base.Decrement>}
          <Base.Input className="ds-field-input" />
          {suffix && <span className="ds-field-fix">{suffix}</span>}
          {buttons && <Base.Increment className="ds-field-step" aria-label={text.increase}><Plus /></Base.Increment>}
        </Base.Group>
      </Base.Root>
    </FieldShell>
  )
}
