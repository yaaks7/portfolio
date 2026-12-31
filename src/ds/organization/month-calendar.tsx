'use client'
import { Plus } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Popover } from '../components/overlays/popover'
import { addDays, formatDay, today, toDate, toDay, weekStart, type Day } from '../lib/dates'
import { PHONE, useMedia } from '../lib/use-media'
import type { CalendarEvent } from './event-card'
import { byStart, CalendarHead, EventLine, isWhole, lanes, ofDay, onDay, useWhen } from './parts/events'

const LINES = 3

/**
 * A month with its events. On a phone, dots under the days and the list of the chosen day.
 * @use Seeing a month at once: a plan, a content calendar, holidays.
 * @avoid Hours that matter: use WeekCalendar. Only picking a date: use Calendar or DateField.
 * @example
 * const [day, setDay] = useState('2027-03-18')
 * <MonthCalendar day={day} onDayChange={setDay} onOpen={() => {}} onAdd={() => {}} events={[
 *   { id: 'a', title: 'Dentist', start: '2027-03-09T10:00', end: '2027-03-09T10:45' },
 *   { id: 'b', title: 'Lisbon', start: '2027-03-18', end: '2027-03-22', tone: 'accent' },
 *   { id: 'c', title: 'Flight', start: '2027-03-18T07:20', end: '2027-03-18T09:55' },
 *   { id: 'd', title: 'Send the report', start: '2027-03-25', end: '2027-03-25', tone: 'alert' },
 *   { id: 'e', title: 'Swim', start: '2027-03-18T18:00', end: '2027-03-18T19:00' },
 *   { id: 'f', title: 'Dinner at the port', start: '2027-03-18T20:00', end: '2027-03-18T22:00' },
 * ]} />
 */
export function MonthCalendar({ day, onDayChange, events, onOpen, onAdd, actions }: {
  /** A day of the month shown. On a phone, also the day whose events are listed. */
  day: Day
  onDayChange: (day: Day) => void
  events: CalendarEvent[]
  /** Pressing an event. Show an EventCard, in a Dialog or in a Drawer. */
  onOpen?: (event: CalendarEvent) => void
  /** Pressing a day, or the plus. */
  onAdd?: (day: Day) => void
  /** On the right of the title, such as Segments to go from month to week. */
  actions?: ReactNode
}) {
  const { text, locale } = useWhen(), phone = useMedia(PHONE), box = useRef<HTMLDivElement>(null), [more, setMore] = useState<Day | null>(null)
  const date = toDate(day), first = toDay(new Date(date.getFullYear(), date.getMonth(), 1)), last = toDay(new Date(date.getFullYear(), date.getMonth() + 1, 0)), weeks: Day[] = []
  for (let w = weekStart(first, locale); w <= last; w = addDays(w, 7)) weeks.push(w)
  const month = (by: number) => { const n = new Date(date.getFullYear(), date.getMonth() + by + 1, 0).getDate(); onDayChange(toDay(new Date(date.getFullYear(), date.getMonth() + by, Math.min(date.getDate(), n)))) }
  const go = (d: Day) => { onDayChange(d); requestAnimationFrame(() => box.current?.querySelector<HTMLElement>(`[data-day="${d}"]`)?.focus()) }
  const keys = (e: KeyboardEvent, d: Day) => {
    const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (by) { e.preventDefault(); go(addDays(d, by)) }
  }
  const sorted = [...events].sort(byStart), now = today(), press = phone || !!onAdd, chosen = ofDay(events, day)
  return (
    <section className="ds-cal" aria-label={text.month}>
      <CalendarHead title={formatDay(day, locale, { month: 'long', year: 'numeric' })} previous={text.previousMonth} next={text.nextMonth} onMove={month} onToday={() => onDayChange(now)} onAdd={onAdd && (() => onAdd(day))} actions={actions} />
      <div className="ds-month" ref={box}>
        <div className="ds-month-names" aria-hidden="true">{weeks.slice(0, 1).flatMap((w) => Array.from({ length: 7 }, (_, i) => <span key={i}>{formatDay(addDays(w, i), locale, { weekday: phone ? 'narrow' : 'short' })}</span>))}</div>
        {weeks.map((w) => {
          const days = Array.from({ length: 7 }, (_, i) => addDays(w, i)), mine = sorted.filter((e) => days.some((d) => onDay(e, d)))
          const placed = lanes([...mine.filter(isWhole), ...mine.filter((e) => !isWhole(e))], w, 7)
          return (
            <div key={w} className="ds-month-week">
              {days.map((d, i) => {
                const n = mine.filter((e) => onDay(e, d)), out = d.slice(0, 7) !== day.slice(0, 7), number = <span className="ds-month-number" data-today={d === now || undefined}>{Number(d.slice(8))}</span>
                const name = `${formatDay(d, locale, { weekday: 'long', month: 'long', day: 'numeric' })}${d === now ? `, ${text.today}` : ''}, ${text.events(n.length)}`
                return (
                  <div key={d} className="ds-month-day" data-out={out || undefined} style={{ gridColumn: i + 1 }}>
                    {press ? <button type="button" data-day={d} className="ds-month-press" aria-label={phone ? name : `${name}, ${text.addEvent}`} aria-pressed={phone ? d === day : undefined} tabIndex={d === day ? 0 : -1} onKeyDown={(e) => keys(e, d)} onClick={() => { onDayChange(d); if (!phone) onAdd?.(d) }}>{number}</button> : number}
                    {phone && n.length > 0 && <span className="ds-month-dots" aria-hidden="true">{n.slice(0, 3).map((e) => <i key={e.id} data-tone={e.tone} />)}</span>}
                  </div>
                )
              })}
              {!phone && placed.filter((p) => p.lane < LINES - 1 || (p.lane === LINES - 1 && !placed.some((q) => q.lane >= LINES && q.start <= p.end && q.end >= p.start))).map(({ e, start, end, lane, cutStart, cutEnd }) => (
                <div key={e.id} className="ds-month-event" data-cut={`${cutStart ? 'start ' : ''}${cutEnd ? 'end' : ''}`} style={{ gridColumn: `${start + 1} / ${end + 2}`, gridRow: lane + 2 }}><EventLine event={e} onOpen={onOpen} /></div>
              ))}
              {!phone && days.map((d, i) => {
                const all = placed.filter((p) => p.start <= i && p.end >= i), hidden = all.filter((p) => p.lane >= LINES || (p.lane === LINES - 1 && placed.some((q) => q.lane >= LINES && q.start <= p.end && q.end >= p.start)))
                return hidden.length > 0 && (
                  <div key={d} className="ds-month-more" style={{ gridColumn: i + 1, gridRow: LINES + 1 }}>
                    <Popover open={more === d} onOpenChange={(o) => setMore(o ? d : null)} title={formatDay(d, locale, { weekday: 'long', month: 'long', day: 'numeric' })} trigger={<button type="button" className="ds-month-rest">{text.moreEvents(hidden.length)}</button>}>
                      <ul className="ds-list-reset ds-day-list">{ofDay(events, d).map((e) => <li key={e.id}><EventLine event={e} wide onOpen={onOpen && ((x) => { setMore(null); onOpen(x) })} /></li>)}</ul>
                    </Popover>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
      {phone && (
        <div className="ds-day-events">
          <h3 className="ds-title-4">{formatDay(day, locale, { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
          {chosen.length ? <ul className="ds-list-reset ds-day-list">{chosen.map((e) => <li key={e.id}><EventLine event={e} wide onOpen={onOpen} /></li>)}</ul> : <p className="ds-day-none">{text.noEvent}</p>}
          {onAdd && <div><Button size="sm" icon={<Plus />} onClick={() => onAdd(day)}>{text.addEvent}</Button></div>}
        </div>
      )}
    </section>
  )
}
