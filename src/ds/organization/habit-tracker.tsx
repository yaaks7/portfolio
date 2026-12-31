'use client'
import { Check } from 'lucide-react'
import { addDays, daysInARow, formatDay, today, type Day } from '../lib/dates'
import { useLocale, useText } from '../lib/text'

export type Habit = {
  id: string
  name: string
  /** The days it was done. */
  days: Day[]
}

/**
 * The last days of each habit, with a box to press per day.
 * @use Things people want to do every day: read, move, sleep early.
 * @avoid A quantity per day: use BarChart or Heatmap. Things to do once: use TaskList.
 * @example
 * const [habits, setHabits] = useState<Habit[]>([
 *   { id: 'read', name: 'Read twenty minutes', days: ['2027-03-12', '2027-03-14', '2027-03-15', '2027-03-16', '2027-03-17'] },
 *   { id: 'swim', name: 'Swim', days: ['2027-03-13', '2027-03-16'] },
 *   { id: 'sleep', name: 'In bed before eleven', days: [] },
 * ])
 * <HabitTracker label="Habits" habits={habits} until="2027-03-18" onToggle={(id, day, done) => setHabits(habits.map((h) => (h.id === id ? { ...h, days: done ? [...h.days, day] : h.days.filter((d) => d !== day) } : h)))} />
 * @example
 * <HabitTracker label="Habits" habits={[]} loading={2} until="2027-03-18" />
 */
export function HabitTracker({ label, habits, onToggle, until = today(), loading }: {
  /** Read by screen readers. */
  label: string
  habits: Habit[]
  /** Leave it out to only show them. */
  onToggle?: (id: string, day: Day, done: boolean) => void
  /** Last day shown, today by default. */
  until?: Day
  /** How many grey lines to show while the habits arrive. */
  loading?: number
}) {
  const text = useText(), locale = useLocale(), days = Array.from({ length: 7 }, (_, i) => addDays(until, i - 6))
  return (
    <div className="ds-habits" role="group" aria-label={label} aria-busy={!!loading || undefined}>
      <div className="ds-habit-days" aria-hidden="true">{days.map((d) => <span key={d} data-today={d === until || undefined}>{formatDay(d, locale, { weekday: 'narrow' })}</span>)}</div>
      {loading ? Array.from({ length: loading }, (_, i) => <div key={i} className="ds-habit"><div className="ds-habit-name"><span className="ds-skeleton" style={{ width: `${[52, 38, 60, 44][i % 4]}%`, minWidth: 90 }} />{i === 0 && <span className="ds-sr" role="status">{text.loading}</span>}</div><div className="ds-habit-boxes">{days.map((d) => <span key={d}><span className="ds-habit-box" /></span>)}</div></div>) : habits.map((h) => {
        const done = new Set(h.days), n = daysInARow(h.days, until)
        return (
          <div key={h.id} className="ds-habit" role="group" aria-label={h.name}>
            <div className="ds-habit-name"><span>{h.name}</span>{n > 0 && <small>{text.inARow(n)}</small>}</div>
            <div className="ds-habit-boxes">{days.map((d) => {
              const on = done.has(d), name = `${formatDay(d, locale, { weekday: 'long', day: 'numeric', month: 'long' })}`, mark = <span className="ds-habit-box" data-on={on || undefined}>{on && <Check aria-hidden="true" />}</span>
              return onToggle ? <button key={d} type="button" aria-pressed={on} aria-label={name} onClick={() => onToggle(h.id, d, !on)}>{mark}</button> : <span key={d} role="img" aria-label={`${name}, ${on ? text.done : text.notDone}`}>{mark}</span>
            })}</div>
          </div>
        )
      })}
    </div>
  )
}
