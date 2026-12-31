'use client'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../../components/actions/button'
import { IconButton } from '../../components/actions/icon-button'
import { addDays, dayOf, daysBetween, formatDay, formatHours, formatTime, minutesOf, type Day } from '../../lib/dates'
import { useLocale, useText } from '../../lib/text'
import type { CalendarEvent } from '../event-card'

/** Last minute counted from midnight of the first day. */
export const lasts = (e: CalendarEvent) => daysBetween(dayOf(e.start), dayOf(e.end)) * 1440 + minutesOf(e.end)
/** Takes the row of whole days: no hour, or more than one day. */
export const isWhole = (e: CalendarEvent) => e.start.length <= 10 || lasts(e) > 1440
export const lastDay = (e: CalendarEvent) => (e.end.length > 10 && minutesOf(e.end) === 0 && dayOf(e.end) > dayOf(e.start) ? addDays(dayOf(e.end), -1) : dayOf(e.end))
export const onDay = (e: CalendarEvent, d: Day) => dayOf(e.start) <= d && lastDay(e) >= d
export const byStart = (a: CalendarEvent, b: CalendarEvent) => a.start.localeCompare(b.start) || lasts(b) - lasts(a) || a.title.localeCompare(b.title)
/** Whole days first, then by hour. */
export const ofDay = (events: CalendarEvent[], d: Day) => events.filter((e) => onDay(e, d)).sort((a, b) => Number(isWhole(b)) - Number(isWhole(a)) || byStart(a, b))

/** Gives every whole-day event the first free line, so that they never overlap. */
export function lanes(events: CalendarEvent[], from: Day, days: number) {
  const ends: number[] = []
  return events.map((e) => {
    const start = Math.max(0, daysBetween(from, dayOf(e.start))), end = Math.min(days - 1, daysBetween(from, lastDay(e)))
    let lane = ends.findIndex((x) => x < start)
    if (lane < 0) lane = ends.length
    ends[lane] = end
    return { e, start, end, lane, cutStart: dayOf(e.start) < from, cutEnd: lastDay(e) > addDays(from, days - 1) }
  })
}

export function useWhen() {
  const locale = useLocale(), text = useText()
  /** The hours, or the days when there are several. */
  const hours = (e: CalendarEvent) => (e.start.length <= 10 ? text.allDay : formatHours(e.start, e.end, locale))
  const full = (e: CalendarEvent) => {
    const a = dayOf(e.start), b = lastDay(e), day = (d: Day) => formatDay(d, locale, { weekday: 'long', month: 'long', day: 'numeric' })
    if (a === b) return `${day(a)}, ${e.start.length <= 10 ? text.allDay.toLowerCase() : hours(e)}`
    return e.start.length <= 10 ? `${day(a)} – ${day(b)}` : `${day(a)}, ${formatTime(e.start, locale)} – ${day(b)}, ${formatTime(e.end, locale)}`
  }
  return { hours, full, locale, text }
}

/** Title, arrows, and the button to add. */
export function CalendarHead({ title, previous, next, onMove, onToday, onAdd, addLabel, actions }: { addLabel?: string; title: string; previous: string; next: string; onMove: (by: 1 | -1) => void; onToday: () => void; onAdd?: () => void; actions?: ReactNode }) {
  const text = useText()
  return (
    <header className="ds-cal-head">
      <h2 className="ds-title-3" aria-live="polite">{title}</h2>
      <div className="ds-cal-move">
        <Button size="sm" onClick={onToday}>{text.today}</Button>
        <IconButton size="sm" label={previous} icon={<ChevronLeft />} onClick={() => onMove(-1)} />
        <IconButton size="sm" label={next} icon={<ChevronRight />} onClick={() => onMove(1)} />
      </div>
      {(actions || onAdd) && <div className="ds-cal-actions">{actions}{onAdd && <IconButton size="sm" variant="secondary" label={addLabel ?? text.addEvent} icon={<Plus />} onClick={onAdd} />}</div>}
    </header>
  )
}

/** One event on one line. */
export function EventLine({ event, onOpen, wide }: { event: CalendarEvent; onOpen?: (e: CalendarEvent) => void; wide?: boolean }) {
  const { hours, locale, text } = useWhen(), whole = isWhole(event)
  const inside = <><i className="ds-event-mark" aria-hidden="true" /><span className="ds-event-title">{event.title}</span>{event.done && <span className="ds-sr">, {text.done}</span>}{!whole && !wide && <span className="ds-event-time"><span className="ds-sr">, </span>{formatTime(event.start, locale)}</span>}{wide && <span className="ds-event-time">{hours(event)}</span>}</>
  const props = { className: 'ds-event-line', 'data-tone': event.done ? undefined : event.tone, 'data-done': event.done || undefined, 'data-whole': whole || undefined, 'data-wide': wide || undefined }
  return onOpen ? <button type="button" {...props} onClick={() => onOpen(event)}>{inside}</button> : <div {...props}>{inside}</div>
}
