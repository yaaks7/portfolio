'use client'
import { Slider as Base } from '@base-ui/react/slider'
import { useState } from 'react'
import { FieldShell, type FieldProps } from './field'
import { useText } from '../../lib/text'

/**
 * A value on a scale, set by sliding.
 * @use A value where the exact number matters less than the feel: volume, a price range, a level.
 * @avoid An exact number: use NumberField. A few named steps: use Segments.
 * @example
 * const [v, setV] = useState(40)
 * <Slider label="Volume" value={v} onChange={(x) => setV(x)} format={(x) => `${x}%`} />
 */
export function Slider<T extends number | [number, number]>({ value, defaultValue, onChange, onCommit, min = 0, max = 100, step = 1, largeStep, format = String, ends, ...field }: FieldProps & {
  /** Two numbers make a range with two handles. */
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
  /** Called when the handle is released. Save here, not in onChange. */
  onCommit?: (value: T) => void
  min?: number
  max?: number
  step?: number
  /** With Shift and an arrow, or Page up and Page down. Without it: ten steps, or a fifth of a short scale. */
  largeStep?: number
  format?: (value: number) => string
  /** Words under the two ends, such as "Easy" and "Hard". */
  ends?: [string, string]
}) {
  const text = useText(), [own, setOwn] = useState<number | readonly number[]>(defaultValue ?? min)
  const now = value ?? own, pair = Array.isArray(now) ? (now as number[]) : null
  return (
    <FieldShell {...field} renderLabel={<Base.Label />} aside={pair ? `${format(pair[0])} ${text.to} ${format(pair[1])}` : format(now as number)} wrap={(inside) => <Base.Root className="ds-slider" value={now as number} onValueChange={(v) => { setOwn(v); onChange?.(v as T) }} onValueCommitted={(v) => onCommit?.(v as T)} min={min} max={max} step={step} largeStep={largeStep ?? Math.max(1, Math.round(Math.min(10, (max - min) / step / 5))) * step} disabled={field.disabled} name={field.name} thumbAlignment="edge">{inside}</Base.Root>}>
      <Base.Control className="ds-slider-control">
        <Base.Track className="ds-slider-track">
          <Base.Indicator className="ds-slider-fill" />
          {(pair ?? [now]).map((_, i) => <Base.Thumb key={i} index={i} className="ds-slider-thumb" getAriaValueText={(_f, v) => format(v)} aria-label={pair ? `${field.label}, ${i ? text.end : text.start}` : undefined} />)}
        </Base.Track>
      </Base.Control>
      {ends && <div className="ds-slider-ends" aria-hidden="true"><span>{ends[0]}</span><span>{ends[1]}</span></div>}
    </FieldShell>
  )
}
