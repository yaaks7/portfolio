'use client'
import { Field } from '@base-ui/react/field'
import { Popover } from '@base-ui/react/popover'
import { CalendarDays, Clock } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import type { DateRange } from 'react-day-picker'
import { Button } from '../components/actions/button'
import { FieldShell, type FieldProps } from '../components/forms/field'
import { addDays, formatDay, formatPeriod, toDate, toDay, today, type Day } from '../lib/dates'
import { useLocale, usePortal, useText } from '../lib/text'
import { useValue } from '../lib/use-value'
import { PHONE, useMedia } from '../lib/use-media'
import { Days, type DaysProps } from './calendar'

/** A field that opens a panel of days. */
function Opener({ field, shown, placeholder, value, size, open, onOpen, children }: { field: FieldProps; shown?: string; placeholder: string; value: string; size?: 'md' | 'lg'; open: boolean; onOpen: (open: boolean) => void; children: ReactNode }) {
  const id = useId(), container = usePortal(), help = !!(field.hint || field.error)
  return (
    <FieldShell {...field} size={size} control={id}>
      <Popover.Root open={open} onOpenChange={(v) => onOpen(v)}>
        <Popover.Trigger id={id} disabled={field.disabled} className="ds-field-box ds-select" aria-labelledby={`${id}-label ${id}-value`} aria-describedby={help ? `${id}-help` : undefined}>
          <span id={`${id}-value`} className="ds-select-value" data-placeholder={shown ? undefined : ''}><span className="ds-truncate">{shown ?? placeholder}</span></span>
          <span className="ds-select-arrow"><CalendarDays aria-hidden="true" /></span>
        </Popover.Trigger>
        <Popover.Portal container={container}>
          <Popover.Positioner className="ds-layer" align="start" sideOffset={4} collisionPadding={8}>
            <Popover.Popup className="ds-pop ds-days-pop" aria-label={field.label}>{children}</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      <Field.Control type="hidden" value={value} readOnly />
    </FieldShell>
  )
}

/**
 * One day, in a form.
 * @use A deadline, a birthday (with `far`), a delivery day.
 * @avoid Dates as the subject of the screen: use Calendar. A start and an end: use PeriodField.
 * @example
 * const [day, setDay] = useState<string | null>(null)
 * <DateField label="Deadline" value={day} onChange={setDay} hint="You can move it later." />
 * <DateField label="Birthday" name="birthday" defaultValue="1998-05-02" far min="1920-01-01" max="2026-12-31" />
 * <DateField label="Delivery" error="Choose a day from Monday to Friday." />
 */
export function DateField({ value: given, defaultValue = null, onChange, placeholder, size, min, max, isDisabled, marks, far, ...field }: FieldProps & DaysProps & {
  /** Such as `2027-03-14`. null when nothing is chosen. A form sends the same text. */
  value?: Day | null
  /** The first value, when the form holds it. */
  defaultValue?: Day | null
  onChange?: (day: Day | null) => void
  placeholder?: string
  size?: 'md' | 'lg'
}) {
  const text = useText(), locale = useLocale(), [open, setOpen] = useState(false), [value, change] = useValue(given, defaultValue, onChange), at = value ?? (max && max < today() ? max : undefined)
  const pick = (d: Day | null) => { change(d); setOpen(false) }, now = today(), allowed = (!min || now >= min) && (!max || now <= max) && !isDisabled?.(now)
  return (
    <Opener field={field} size={size} shown={value ? formatDay(value, locale) : undefined} placeholder={placeholder ?? text.pickDate} value={value ?? ''} open={open} onOpen={setOpen}>
      <Days {...{ min, max, isDisabled, marks, far }} picker={{ mode: 'single', required: true, autoFocus: true, selected: value ? toDate(value) : undefined, defaultMonth: at ? toDate(at) : undefined, onSelect: (d: Date) => pick(toDay(d)) }} />
      {(allowed || value) && <div className="ds-days-foot">{allowed && <Button size="sm" variant="quiet" onClick={() => pick(now)}>{text.today}</Button>}{value && field.optional && <Button size="sm" variant="quiet" onClick={() => pick(null)}>{text.clear}</Button>}</div>}
    </Opener>
  )
}

export type Period = { from: Day; to: Day }
/** The usual periods, ending today. */
export function usePeriods(): { label: string; period: Period }[] {
  const text = useText(), to = today(), [y, m] = to.split('-')
  const last = addDays(`${y}-${m}-01`, -1)
  return [
    { label: text.lastDays(7), period: { from: addDays(to, -6), to } }, { label: text.lastDays(30), period: { from: addDays(to, -29), to } }, { label: text.lastDays(90), period: { from: addDays(to, -89), to } },
    { label: text.thisMonth, period: { from: `${y}-${m}-01`, to } }, { label: text.lastMonth, period: { from: `${last.slice(0, 8)}01`, to: last } }, { label: text.thisYear, period: { from: `${y}-01-01`, to } },
  ]
}

/**
 * A start and an end, with the usual periods one press away.
 * @use Filtering a dashboard, a stay, holidays.
 * @avoid Three or four fixed periods: use Segments.
 * @example
 * const [p, setP] = useState<{ from: string; to: string } | null>({ from: '2027-03-01', to: '2027-03-14' })
 * <PeriodField label="Period" value={p} onChange={setP} />
 */
export function PeriodField({ value: given, defaultValue = null, onChange, placeholder, size, shortcuts = true, min, max, isDisabled, marks, ...field }: FieldProps & Omit<DaysProps, 'far'> & {
  /** A form sends `2027-03-01/2027-03-14`. */
  value?: Period | null
  /** The first value, when the form holds it. */
  defaultValue?: Period | null
  onChange?: (period: Period) => void
  placeholder?: string
  size?: 'md' | 'lg'
  /** The list on the left: last 7 days, this month. false for a stay or a booking. */
  shortcuts?: boolean
}) {
  const text = useText(), locale = useLocale(), phone = useMedia(PHONE), usual = usePeriods(), [value, change] = useValue<Period | null>(given, defaultValue, onChange as (p: Period | null) => void)
  const [open, setOpen] = useState(false), [draft, setDraft] = useState<DateRange>()
  const done = (p: Period) => { change(p); setDraft(undefined); setOpen(false) }
  const shown = draft ?? (value ? { from: toDate(value.from), to: toDate(value.to) } : undefined)
  return (
    <Opener field={field} size={size} shown={value ? formatPeriod(value, locale) : undefined} placeholder={placeholder ?? text.pickPeriod} value={value ? `${value.from}/${value.to}` : ''} open={open} onOpen={(v) => { setOpen(v); setDraft(undefined) }}>
      <div className="ds-period">
        {shortcuts && <div className="ds-period-list">{usual.filter((u) => (!min || u.period.from >= min) && (!max || u.period.to <= max)).map((u) => <button key={u.label} type="button" className="ds-period-item" aria-pressed={!draft && value?.from === u.period.from && value.to === u.period.to} onClick={() => done(u.period)}>{u.label}</button>)}</div>}
        <Days {...{ min, max, isDisabled, marks }} picker={{ mode: 'range', resetOnSelect: true, required: false, autoFocus: true, numberOfMonths: phone ? 1 : 2, selected: shown, defaultMonth: value ? toDate(value.from) : undefined, onSelect: (r: DateRange | undefined) => { if (r?.from && r.to) done({ from: toDay(r.from), to: toDay(r.to) }); else setDraft(r ?? { from: undefined }) } } as never} />
      </div>
    </Opener>
  )
}

/**
 * An hour and minutes, typed or chosen.
 * @use The time of a meeting, a reminder, opening hours.
 * @avoid A duration: use NumberField with minutes.
 * @example
 * <TimeField label="Reminder" defaultValue="08:30" />
 */
export function TimeField({ value, defaultValue, onChange, min, max, step, required, size, ...field }: FieldProps & {
  /** 24 hours, such as `17:45`. The screen follows the habits of the user. */
  value?: string
  defaultValue?: string
  onChange?: (time: string) => void
  min?: string
  max?: string
  /** Minutes between two choices. */
  step?: number
  required?: boolean
  size?: 'md' | 'lg'
}) {
  return (
    <FieldShell {...field} size={size}>
      <div className="ds-field-box"><Field.Control type="time" value={value} defaultValue={defaultValue} min={min} max={max} step={step && step * 60} required={required} onValueChange={(v) => onChange?.(v)} className="ds-field-input ds-time" /><Clock size={18} strokeWidth={1.75} className="ds-field-fix" aria-hidden="true" /></div>
    </FieldShell>
  )
}
