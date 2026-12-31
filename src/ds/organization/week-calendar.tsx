'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { addDays, atMinutes, dayOf, daysBetween, formatDay, formatPeriod, formatTime, minutesOf, today, weekStart, type Day } from '../lib/dates'
import { PHONE, useMedia } from '../lib/use-media'
import type { CalendarEvent } from './event-card'
import { byStart, CalendarHead, EventLine, isWhole, lanes, lasts, onDay, useWhen } from './parts/events'

type Drag = { id: string; days: number; minutes: number; keys?: boolean }
const STEP = 15
/** While it loads: the hour and the length of what may come, for each day. */
const WAIT = [[[1, 1.5], [5, 1]], [[2, 1]], [[1, 1], [4, 1.5]], [[3, 1]], [[1, 1.5], [6, 1]], [], []]

/** Events at the same time share the width. */
function columns(events: CalendarEvent[]) {
  const out: { e: CalendarEvent; col: number; of: number }[] = []
  let group: typeof out = [], end = -1
  const close = () => { const of = Math.max(...group.map((g) => g.col)) + 1; for (const g of group) g.of = of; group = [] }
  for (const e of events) {
    const start = minutesOf(e.start)
    if (group.length && start >= end) close()
    let col = 0
    while (group.some((g) => g.col === col && lasts(g.e) > start)) col++
    const item = { e, col, of: 1 }
    group.push(item); out.push(item); end = Math.max(group.length > 1 ? end : -1, lasts(e))
  }
  if (group.length) close()
  return out
}

/**
 * Days side by side with their hours. One day at a time on a phone, with the week above.
 * @use Appointments, classes, shifts: things that start and end at a given hour.
 * @avoid A view of the month: use MonthCalendar. What comes today, on a home: use Timeline. Tasks without an hour: a List beside it.
 * @example
 * const [day, setDay] = useState('2027-03-17')
 * const [events, setEvents] = useState<CalendarEvent[]>([
 *   { id: 'a', title: 'Review of the week', start: '2027-03-15T09:00', end: '2027-03-15T10:00', done: true },
 *   { id: 'b', title: 'Lesson: the Kelly stake', start: '2027-03-17T10:30', end: '2027-03-17T12:00', tone: 'accent' },
 *   { id: 'c', title: 'Call the bank', start: '2027-03-17T11:00', end: '2027-03-17T11:30', tone: 'alert' },
 *   { id: 'd', title: 'Swim', start: '2027-03-18T12:15', end: '2027-03-18T13:15', place: 'Pool' },
 *   { id: 'e', title: 'Lisbon', start: '2027-03-19', end: '2027-03-21' },
 * ])
 * <WeekCalendar day={day} onDayChange={setDay} events={events} from={8} to={15} onOpen={() => {}} onAdd={() => {}} onMove={(e, when) => setEvents(events.map((x) => (x.id === e.id ? { ...x, ...when } : x)))} />
 * @example
 * <WeekCalendar loading day="2027-03-17" onDayChange={() => {}} events={[]} from={8} to={13} />
 */
export function WeekCalendar({ day, onDayChange, events, days = 7, from = 8, to = 20, onOpen, onAdd, addLabel, onMove, actions, loading }: {
  /** A day of the week shown. */
  day: Day
  onDayChange: (day: Day) => void
  events: CalendarEvent[]
  /** How many days side by side. A phone always shows one. */
  days?: 1 | 3 | 7
  /** First and last hour shown. An event outside makes it longer. */
  from?: number
  to?: number
  /** Pressing an event. Show an EventCard in a Drawer. */
  onOpen?: (event: CalendarEvent) => void
  /** Pressing an empty hour, or the plus. Receives the start of a one hour event. The plus takes the first free hour of the day from 9:00, and never one that is past. Two events may share an hour. */
  onAdd?: (start: string) => void
  /** Name of the plus, for screen readers. "Add an event" without it. */
  addLabel?: string
  /** Lets people move events with the pointer or the keyboard. Also let them change the hours in the panel you open. */
  onMove?: (event: CalendarEvent, when: { start: string; end: string }) => void
  /** The events are not here yet: the days and the hours show, and the places of what comes. */
  loading?: boolean
  /** On the right of the title, such as Segments to go from week to month. */
  actions?: ReactNode
}) {
  const { text, locale } = useWhen(), phone = useMedia(PHONE), help = useId(), grid = useRef<HTMLDivElement>(null), [drag, setDrag] = useState<Drag | null>(null), [said, say] = useState(''), [clock, setClock] = useState<string | null>(null)
  useEffect(() => {
    const read = () => { const d = new Date(); setClock(atMinutes(today(), d.getHours() * 60 + d.getMinutes())) }
    read(); const t = setInterval(read, 30000); return () => clearInterval(t)
  }, [])
  // 9 AM, or 9:00 as the events write it.
  const hour = (h: number) => { const f = new Intl.DateTimeFormat(locale, { hour: 'numeric' }), d = new Date(2000, 0, 1, h); return f.resolvedOptions().hour12 ? f.format(d) : formatTime(atMinutes('2000-01-01', h * 60), locale) }
  const HOUR = phone ? 64 : 52, count = phone ? 1 : days, start = count === 7 ? weekStart(day, locale) : day, list = Array.from({ length: count }, (_, i) => addDays(start, i)), now = clock ? dayOf(clock) : null
  const shown = (loading ? [] : events).filter((e) => list.some((d) => onDay(e, d))).sort(byStart), whole = shown.filter(isWhole), timed = shown.filter((e) => !isWhole(e))
  const first = Math.min(from, ...timed.map((e) => Math.floor(minutesOf(e.start) / 60))), last = Math.max(to, ...timed.map((e) => Math.ceil(lasts(e) / 60)))
  const hours = Array.from({ length: last - first }, (_, i) => first + i), bands = lanes(whole, start, count), by = count === 7 ? 7 : count
  const moved = (e: CalendarEvent, d: Drag) => {
    const length = lasts(e) - minutesOf(e.start), at = Math.min(Math.max(first * 60, minutesOf(e.start) + d.minutes), last * 60 - length), on = addDays(dayOf(e.start), d.days), where = on < list[0] ? list[0] : on > list[count - 1] ? list[count - 1] : on
    return { start: atMinutes(where, at), end: atMinutes(where, at + length) }
  }
  const drop = (e: CalendarEvent, d: Drag | null) => {
    setDrag(null)
    if (!d) return
    const w = moved(e, d)
    if (w.start === e.start) return
    onMove?.(e, w); say(`${e.title}, ${spoken(w.start)}`)
    // Another day is another column: the event is drawn again there, and takes the focus back.
    if (d.keys) setTimeout(() => grid.current?.querySelector<HTMLElement>(`[data-event="${CSS.escape(e.id)}"]`)?.focus({ preventScroll: true }))
  }
  const spoken = (m: string) => `${formatDay(dayOf(m), locale, { weekday: 'long', day: 'numeric' })}, ${formatTime(m, locale)}`
  const title = count === 1 ? formatDay(day, locale, { weekday: phone ? 'short' : 'long', month: 'long', day: 'numeric' }) : formatPeriod({ from: list[0], to: list[count - 1] }, locale)
  const names = count === 7 ? [text.previousWeek, text.nextWeek] : count === 1 ? [text.previousDay, text.nextDay] : [text.previous, text.next]
  const free = () => {
    const mine = events.filter((e) => !isWhole(e) && dayOf(e.start) === day), least = Math.max(Math.max(first, 9) * 60, day === now ? Math.ceil(minutesOf(clock!) / 30) * 30 : 0)
    for (let m = least; m + 60 <= last * 60; m += 30) if (!mine.some((e) => minutesOf(e.start) < m + 60 && lasts(e) > m)) return m
    return Math.min(least, last * 60 - 60)
  }
  const y = (minutes: number) => ((minutes - first * 60) / 60) * HOUR
  return (
    <section className="ds-cal" aria-label={title} aria-busy={loading || undefined}>{loading && <span className="ds-sr" role="status">{text.loading}</span>}
      <CalendarHead title={title} previous={names[0]} next={names[1]} onMove={(n) => onDayChange(addDays(day, n * by))} onToday={() => onDayChange(today())} onAdd={onAdd && (() => onAdd(atMinutes(day, free())))} addLabel={addLabel} actions={actions} />
      {phone && days > 1 && <div className="ds-week-strip">{Array.from({ length: 7 }, (_, i) => addDays(weekStart(day, locale), i)).map((d) => {
        const n = events.filter((e) => onDay(e, d))
        return <button key={d} type="button" className="ds-month-press" aria-pressed={d === day} aria-label={`${formatDay(d, locale, { weekday: 'long', month: 'long', day: 'numeric' })}, ${text.events(n.length)}`} onClick={() => onDayChange(d)}><small>{formatDay(d, locale, { weekday: 'narrow' })}</small><span className="ds-month-number" data-today={d === now || undefined}>{Number(d.slice(8))}</span>{n.length > 0 && <span className="ds-month-dots" aria-hidden="true">{n.slice(0, 3).map((e) => <i key={e.id} data-tone={e.tone} />)}</span>}</button>
      })}</div>}
      <div className="ds-week" style={{ '--days': count, '--hour': `${HOUR}px` } as React.CSSProperties}>
        {count > 1 && <div className="ds-week-names">{list.map((d, i) => <div key={d} style={{ gridColumn: i + 2 }}><span>{formatDay(d, locale, { weekday: 'short' })}</span><span className="ds-month-number" data-today={d === now || undefined}>{Number(d.slice(8))}</span></div>)}</div>}
        {bands.length > 0 && <div className="ds-week-whole"><span className="ds-week-hour">{text.allDay}</span>{bands.map(({ e, start: a, end: b, lane, cutStart, cutEnd }) => <div key={e.id} className="ds-month-event" data-cut={`${cutStart ? 'start ' : ''}${cutEnd ? 'end' : ''}`} style={{ gridColumn: `${a + 2} / ${b + 3}`, gridRow: lane + 1 }}><EventLine event={e} onOpen={onOpen} /></div>)}</div>}
        <div className="ds-week-grid" ref={grid} style={{ height: hours.length * HOUR }}>
          <div className="ds-week-hours" aria-hidden="true">{hours.map((h) => <span key={h} className="ds-week-hour" data-first={h === first || undefined} style={{ top: (h - first) * HOUR }}>{hour(h)}</span>)}</div>
          {list.map((d, i) => {
            const mine = timed.filter((e) => dayOf(e.start) === d), held = drag && mine.find((e) => e.id === drag.id), when = held && moved(held, drag)
            // The held event stays in its own column until the drop and only slides, so the pointer never loses it.
            const here = [...columns(mine.filter((e) => e !== held)), ...(held && when ? [{ e: { ...held, start: when.start, end: when.end }, col: 0, of: 1 }] : [])]
            return (
              // The plus above does the same for the keyboard.
              <div key={d} className="ds-week-day" data-add={onAdd ? '' : undefined} style={{ gridColumn: i + 2 }} role="group" aria-label={`${formatDay(d, locale, { weekday: 'long', month: 'long', day: 'numeric' })}, ${text.events(mine.length)}`}
                onClick={(ev) => { if (ev.target === ev.currentTarget && onAdd) onAdd(atMinutes(d, first * 60 + Math.floor(((ev.clientY - ev.currentTarget.getBoundingClientRect().top) / HOUR) * 2) * 30)) }}>
                {here.map(({ e, col, of }) => (
                  <Block key={e.id} event={e} help={onMove && help} held={drag?.id === e.id} shift={drag?.id === e.id ? daysBetween(d, dayOf(e.start)) : 0} hour={HOUR} top={y(minutesOf(e.start))} height={((lasts(e) - minutesOf(e.start)) / 60) * HOUR} col={col} of={of} onOpen={onOpen}
                    move={onMove && { drag, setDrag: (x) => { setDrag(x); const o = timed.find((t) => t.id === e.id)!; if (x?.keys) say(`${o.title}, ${spoken(moved(o, x).start)}`) }, drop: (x) => drop(timed.find((t) => t.id === e.id)!, x), width: () => (grid.current?.querySelector('.ds-week-day')?.getBoundingClientRect().width ?? 1) }} />
                ))}
                {loading && WAIT[i % 7].filter(([at, long]) => at + long <= hours.length).map(([at, long]) => <span key={at} className="ds-event ds-event-wait" aria-hidden="true" style={{ top: at * HOUR, height: long * HOUR, left: 0, width: '100%' }}><span className="ds-skeleton" /></span>)}
                {clock && now === d && minutesOf(clock) >= first * 60 && minutesOf(clock) < last * 60 && <span className="ds-week-now" style={{ top: y(minutesOf(clock)) }}><span className="ds-sr">{text.now}, {formatTime(clock, locale)}</span></span>}
              </div>
            )
          })}
        </div>
      </div>
      {onMove && <><p id={help} hidden>{text.moveTime}</p><p className="ds-sr" aria-live="assertive">{said}</p></>}
    </section>
  )
}

function Block({ event: e, shift, hour, top, height, col, of, onOpen, held, help, move }: {
  event: CalendarEvent; shift: number; hour: number; top: number; height: number; col: number; of: number; onOpen?: (e: CalendarEvent) => void; held: boolean; help?: string
  move?: { drag: Drag | null; setDrag: (d: Drag | null) => void; drop: (d: Drag | null) => void; width: () => number }
}) {
  const { hours, text } = useWhen(), box = useRef<HTMLButtonElement>(null), from = useRef<{ x: number; y: number; on: boolean; timer?: ReturnType<typeof setTimeout>; last?: Drag } | null>(null), skip = useRef(false)
  // Once a finger holds the event, it moves the event and no longer the page.
  useEffect(() => { const el = box.current, stop = (ev: TouchEvent) => { if (from.current?.on) ev.preventDefault() }; el?.addEventListener('touchmove', stop, { passive: false }); return () => el?.removeEventListener('touchmove', stop) }, [])
  const down = (ev: PointerEvent) => {
    if (!move || ev.button) return
    const f: NonNullable<typeof from.current> = (from.current = { x: ev.clientX, y: ev.clientY, on: false }), el = ev.currentTarget, id = ev.pointerId
    skip.current = false
    if (ev.pointerType !== 'mouse') f.timer = setTimeout(() => { f.on = true; try { el.setPointerCapture(id) } catch { /* the finger already left */ } move.setDrag({ id: e.id, days: 0, minutes: 0 }) }, 320)
  }
  const slide = (ev: PointerEvent) => {
    const f = from.current
    if (!f || !move) return
    const dx = ev.clientX - f.x, dy = ev.clientY - f.y
    if (!f.on) { if (Math.hypot(dx, dy) < 5) return; if (f.timer) { clearTimeout(f.timer); from.current = null; return } f.on = true; ev.currentTarget.setPointerCapture(ev.pointerId) }
    f.last = { id: e.id, days: Math.round(dx / move.width()), minutes: Math.round(((dy / hour) * 60) / STEP) * STEP }; move.setDrag(f.last)
  }
  const up = (ok: boolean) => { const f = from.current; from.current = null; if (!f) return; clearTimeout(f.timer); if (f.on) { skip.current = true; move?.drop(ok ? (f.last ?? null) : null) } }
  const keys = (ev: KeyboardEvent) => {
    if (!move) return
    const d = held && move.drag?.keys ? move.drag : null
    if (ev.key === ' ') { ev.preventDefault(); if (d) move.drop(d); else move.setDrag({ id: e.id, days: 0, minutes: 0, keys: true }); return }
    if (!d) return
    const by = { ArrowUp: [0, -STEP], ArrowDown: [0, STEP], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[ev.key]
    if (by) { ev.preventDefault(); move.setDrag({ ...d, days: d.days + by[0], minutes: d.minutes + by[1] }) } else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); move.drop(null) } else if (ev.key === 'Enter') { ev.preventDefault(); move.drop(d) }
  }
  const small = height < 40, timed = height > 56, rows = (used: number) => Math.max(1, Math.floor((height - 10 - used) / 18))
  return (
    <button ref={box} type="button" className="ds-event" data-event={e.id} title={e.title} data-tone={e.done ? undefined : e.tone} data-done={e.done || undefined} data-held={held || undefined} data-small={small || undefined} data-move={move ? '' : undefined} data-still={(!onOpen && !move) || undefined} aria-describedby={help} style={{ top, height: Math.max(height, 24), translate: `${shift * 100}% 0`, left: `${(col / of) * 100}%`, width: `${100 / of}%` }}
      onPointerDown={down} onPointerMove={slide} onPointerUp={() => up(true)} onPointerCancel={() => up(false)} onContextMenu={(ev) => { if (from.current) ev.preventDefault() }} onKeyDown={keys} onKeyUp={(ev) => { if (move && ev.key === ' ') ev.preventDefault() }} onBlur={() => { if (held && move?.drag?.keys && box.current?.isConnected) move.drop(null) }}
      onClick={() => { if (skip.current) { skip.current = false; return } onOpen?.(e) }}>
      <span className="ds-event-in"><span className="ds-event-title" style={small ? undefined : { '--rows': rows(timed ? 18 : 0), '--rows-narrow': rows(0) } as React.CSSProperties}>{e.title}</span>{e.done && <span className="ds-sr">, {text.done}</span>}<span className={small || timed ? 'ds-event-time' : 'ds-sr'}><span className="ds-sr">, </span>{hours(e)}</span>{e.place && height > 70 && <span className="ds-event-time">{e.place}</span>}</span>
    </button>
  )
}
