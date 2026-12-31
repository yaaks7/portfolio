'use client'
import { Clock, MapPin, UsersRound } from 'lucide-react'
import type { ReactNode } from 'react'
import { useWhen } from './parts/events'

export type CalendarEvent = {
  id: string
  title: string
  /** `2027-03-14T09:30`, or `2027-03-14` when it takes the whole day. */
  start: string
  /** Same form as `start`. For whole days, the last day included. */
  end: string
  /** accent for what matters most this week, alert for what needs the person, such as a move to accept. normal for the rest. */
  tone?: 'normal' | 'accent' | 'alert'
  place?: string
  /** A task that is done. It keeps its place, struck through. */
  done?: boolean
}

/**
 * Everything about one event.
 * @use What a calendar opens: inside a Drawer, on a computer and on a phone, or next to a list.
 * @avoid An event inside a calendar: the calendar draws it. Changing it: use a Form with DateField.
 * @example
 * <EventCard event={{ id: 'b', title: 'Lesson: the Kelly stake', start: '2027-03-17T10:30', end: '2027-03-17T12:00', place: 'Room 12, second floor', tone: 'accent' }} people={['Maya Lind', 'Tom Reyes']} actions={<><Button variant="primary">Join</Button><Button>Change</Button></>}>Bring the results of the last exercise.</EventCard>
 */
export function EventCard({ event, people, actions, children, titleless }: {
  event: CalendarEvent
  /** Names. */
  people?: string[]
  /** Buttons. */
  actions?: ReactNode
  /** Notes. */
  children?: ReactNode
  /** When the Drawer around it already has the title. */
  titleless?: boolean
}) {
  const { full } = useWhen()
  return (
    <article className="ds-event-card">
      {!titleless && <h3 className="ds-title-3">{event.title}</h3>}
      <ul className="ds-list-reset">
        <li data-tone={event.tone}><Clock aria-hidden="true" /><span>{full(event)}</span></li>
        {event.place && <li><MapPin aria-hidden="true" /><span>{event.place}</span></li>}
        {people && people.length > 0 && <li><UsersRound aria-hidden="true" /><span>{people.join(', ')}</span></li>}
      </ul>
      {children && <div className="ds-event-notes">{children}</div>}
      {actions && <div className="ds-event-actions">{actions}</div>}
    </article>
  )
}
