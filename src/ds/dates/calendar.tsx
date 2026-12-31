'use client'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { useMemo } from 'react'
import { DayButton, DayPicker, type DayButtonProps, type DayPickerProps } from 'react-day-picker'
import { firstWeekday, toDate, toDay, type Day } from '../lib/dates'
import { useLocale, useText } from '../lib/text'

export type Mark = 'normal' | 'accent' | 'alert'
export type DaysProps = {
  /** First and last day that can be chosen. */
  min?: Day
  max?: Day
  /** Days that cannot be chosen: full, closed. */
  isDisabled?: (day: Day) => boolean
  /** A dot under a day: something is planned. Say it elsewhere too. */
  marks?: Record<Day, Mark>
  /** Lists of months and years above, to go far: a birthday. Set `min` and `max` with it. */
  far?: boolean
}
const icons = { left: ChevronLeft, right: ChevronRight, up: ChevronUp, down: ChevronDown }

/** The grid of days. Internal: Calendar, DateField and PeriodField use it. */
export function Days({ min, max, isDisabled, marks, far, picker }: DaysProps & { picker: DayPickerProps }) {
  const text = useText(), locale = useLocale()
  const f = useMemo(() => {
    const make = (o: Intl.DateTimeFormatOptions) => { const x = new Intl.DateTimeFormat(locale, o); return (d: Date) => x.format(d) }
    return { caption: make({ month: 'long', year: 'numeric' }), short: make({ weekday: 'narrow' }), day: make({ weekday: 'long' }), full: make({ dateStyle: 'full' }), month: make({ month: 'long' }) }
  }, [locale])
  const Cell = useMemo(() => function Cell(p: DayButtonProps) {
    const mark = marks?.[toDay(p.day.date)]
    return <DayButton {...p}>{p.children}{mark && <i className="ds-day-mark" data-tone={mark} />}</DayButton>
  }, [marks])
  return (
    <DayPicker
      {...(picker as object)} className="ds-days" showOutsideDays={picker.numberOfMonths === undefined || picker.numberOfMonths === 1} weekStartsOn={firstWeekday(locale) as 0} navLayout="around"
      captionLayout={far ? 'dropdown' : 'label'} startMonth={min ? toDate(min) : undefined} endMonth={max ? toDate(max) : undefined}
      disabled={[...(min ? [{ before: toDate(min) }] : []), ...(max ? [{ after: toDate(max) }] : []), ...(isDisabled ? [(d: Date) => isDisabled(toDay(d))] : [])]}
      formatters={{ formatCaption: f.caption, formatWeekdayName: f.short, formatMonthDropdown: f.month }}
      labels={{ labelWeekday: f.day, labelGrid: f.caption, labelNext: () => text.nextMonth, labelPrevious: () => text.previousMonth, labelMonthDropdown: () => text.month, labelYearDropdown: () => text.year, labelDayButton: (d, m) => `${f.full(d)}${m.today ? `, ${text.today}` : ''}${m.selected ? `, ${text.selected}` : ''}` }}
      components={{ DayButton: Cell, Chevron: ({ orientation = 'left' }) => { const Icon = icons[orientation]; return <Icon aria-hidden="true" /> } }}
    />
  )
}

/**
 * A month always open on the page.
 * @use Picking a day when dates are the subject of the screen: booking, planning, a journal.
 * @avoid A date in a form: use DateField. Events with their names: use the calendar of the organization block.
 * @example
 * const [day, setDay] = useState<string | null>('2027-03-18')
 * <Calendar value={day} onChange={setDay} marks={{ '2027-03-09': 'normal', '2027-03-18': 'accent', '2027-03-25': 'alert' }} />
 */
export function Calendar({ value, onChange, months = 1, ...days }: DaysProps & {
  /** Such as `2027-03-14`. null when nothing is chosen. */
  value: Day | null
  onChange: (day: Day) => void
  /** Side by side, or one above the other on a phone. */
  months?: 1 | 2
}) {
  return <Days {...days} picker={{ mode: 'single', required: true, selected: value ? toDate(value) : undefined, defaultMonth: value ? toDate(value) : undefined, numberOfMonths: months, onSelect: (d: Date) => onChange(toDay(d)) }} />
}
