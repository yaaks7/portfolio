'use client'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { Star } from 'lucide-react'
import { useState } from 'react'
import { useLocale, useText } from '../../lib/text'
import { useValue } from '../../lib/use-value'
import { GroupShell, type FieldProps } from './field'

/**
 * Stars to give an opinion.
 * @use Reviews, how a session felt.
 * @avoid A precise score: use NumberField or Slider. Showing an average: use Stars.
 * @example
 * const [n, setN] = useState(4)
 * <Rating label="How was the session?" value={n} onChange={setN} />
 */
export function Rating({ value: given, defaultValue = 0, onChange, max = 5, ...field }: FieldProps & { value?: number; /** The first value, when the form holds it. */ defaultValue?: number; onChange?: (value: number) => void; max?: number }) {
  const text = useText(), [over, setOver] = useState(0), [value, change] = useValue(given, defaultValue, onChange)
  return (
    <GroupShell {...field} group={<RadioGroup value={value} onValueChange={(v) => change(v as number)} disabled={field.disabled} onPointerLeave={() => setOver(0)} />} layout="ds-rating">
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => <Radio.Root key={n} value={n} aria-label={text.stars(n, max)} className="ds-rating-star" data-on={n <= (over || value) || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOver(n) }}><Star aria-hidden="true" /></Radio.Root>)}
    </GroupShell>
  )
}

/**
 * An average note, to read.
 * @use Next to a product, a place, a course.
 * @avoid Asking for a note: use Rating.
 * @example
 * <Stars value={4.3} count={128} />
 */
export function Stars({ value, count, max = 5 }: { /** An average is shown with one decimal. The note of one person, whole and without `count`, shows its stars alone. */ value: number; /** How many people answered. */ count?: number; max?: number }) {
  const text = useText(), locale = useLocale(), short = Math.round(value * 10) / 10, said = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(short)
  return (
    <span className="ds-stars">
      <span className="ds-stars-row" role="img" aria-label={text.stars(short, max)} style={{ '--on': `${(value / max) * 100}%` } as never}>
        <span>{Array.from({ length: max }, (_, i) => <Star key={i} />)}</span><span>{Array.from({ length: max }, (_, i) => <Star key={i} />)}</span>
      </span>
      {(count !== undefined || !Number.isInteger(short)) && <span aria-hidden="true">{said}</span>}{count !== undefined && <span className="ds-stars-count">({count})</span>}
    </span>
  )
}
