const nowMs = () => { const d = new Date(), t = toDate(today()); return t.setHours(d.getHours(), d.getMinutes(), d.getSeconds()) }
/** How long ago, in short: "3 min ago", "2 days ago", then the date after a week. */
export function timeAgo(at: Date | number | string, locale = 'en-US', from = nowMs()) {
  const d = new Date(at), s = Math.round((d.getTime() - from) / 1000), f = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'short' }), a = Math.abs(s)
  return a < 60 ? f.format(0, 'second') : a < 3600 ? f.format(Math.round(s / 60), 'minute') : a < 86400 ? f.format(Math.round(s / 3600), 'hour') : a < 7 * 86400 ? f.format(Math.round(s / 86400), 'day') : formatDay(toDay(d), locale)
}
/** Days travel as text, `2027-03-14`, so a time zone never moves them. */
export type Day = string
export const toDate = (d: Day) => { const [y, m, n] = d.split('-').map(Number); return new Date(y, m - 1, n) }
export const toDay = (d: Date): Day => `${String(d.getFullYear()).padStart(4, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
let fixed: Day | undefined
/** For a sample or a test: every component and every function below takes this day for today. `setToday('2027-01-12')`, once, in `src/data.ts`. */
export const setToday = (day?: Day) => { fixed = day }
export const today = (): Day => fixed ?? toDay(new Date())
/** addDays('2027-02-27', 2) gives 2027-03-01. */
export const addDays = (d: Day, n: number): Day => { const x = toDate(d); x.setDate(x.getDate() + n); return toDay(x) }
/** French writes the first of the month 1er, which browsers do not do. */
const first = (parts: { type: string; value: string }[], locale: string) => parts.map((p) => (p.type === 'day' && p.value === '1' && /^fr\b/.test(locale) && parts.some((m) => m.type === 'month' && /\D/.test(m.value)) ? '1er' : p.value)).join('')
/** formatDay('2027-03-14', 'en-US') gives Mar 14, 2027. */
export const formatDay = (d: Day, locale = 'en-US', options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) => first(new Intl.DateTimeFormat(locale, options).formatToParts(toDate(d)), locale)
/** formatPeriod({ from: '2027-03-01', to: '2027-03-14' }, 'en-US') gives Mar 1 – 14, 2027. */
export const formatPeriod = (p: { from: Day; to: Day }, locale = 'en-US') => first(new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).formatRangeToParts(toDate(p.from), toDate(p.to)), locale)
/** 0 for Sunday, 1 for Monday. */
export function firstWeekday(locale: string) {
  const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } }
  const info = l.getWeekInfo?.() ?? l.weekInfo // Firefox has neither.
  return (info ? info.firstDay % 7 : ['US', 'CA', 'MX', 'BR', 'JP', 'IN', 'IL', 'KR'].includes(l.maximize().region ?? '') ? 0 : 1) as 0 | 1 | 6
}
/** Now, as a Moment: 2027-03-14T09:30. */
export const now = (): Moment => { const d = new Date(); return atMinutes(today(), d.getHours() * 60 + d.getMinutes()) }
/** A moment of a day, `2027-03-14T09:30`, in the time of the person. */
export type Moment = string
export const dayOf = (m: Moment): Day => m.slice(0, 10)
/** minutesOf('2027-03-14T09:30') gives 570. */
export const minutesOf = (m: Moment) => (m.length > 10 ? Number(m.slice(11, 13)) * 60 + Number(m.slice(14, 16)) : 0)
/** atMinutes('2027-03-14', 570) gives 2027-03-14T09:30. Past midnight, it goes to the next day. */
export const atMinutes = (d: Day, minutes: number): Moment => { const n = Math.floor(minutes / 1440), m = minutes - n * 1440; return `${n ? addDays(d, n) : d}T${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }
/** formatTime('2027-03-14T09:30', 'en-US') gives 9:30 AM. */
export const formatTime = (m: Moment, locale = 'en-US') => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, 0, minutesOf(m)))
/** formatHours('2027-03-14T09:00', '2027-03-14T10:30', 'en-US') gives 9:00 – 10:30 AM. The hours look the same as those of formatTime. */
export function formatHours(a: Moment, b: Moment, locale = 'en-US') {
  const f = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' })
  return f.resolvedOptions().hour12 ? f.formatRange(new Date(2000, 0, 1, 0, minutesOf(a)), new Date(2000, 0, 1, 0, minutesOf(b) || 1440)) : `${formatTime(a, locale)} – ${formatTime(b, locale)}`
}
/** daysBetween('2027-02-27', '2027-03-01') gives 2. */
export const daysBetween = (a: Day, b: Day) => Math.round((toDate(b).getTime() - toDate(a).getTime()) / 864e5)
/** Days in a row that end today or yesterday: today is not lost until midnight. */
export function daysInARow(days: Day[], now = today()) {
  const done = new Set(days)
  let d = done.has(now) ? now : addDays(now, -1), n = 0
  while (done.has(d)) { n++; d = addDays(d, -1) }
  return n
}
/** First day of the week that holds this day. */
export const weekStart = (d: Day, locale: string) => addDays(d, -((toDate(d).getDay() - firstWeekday(locale) + 7) % 7))
/** A date as people say it, for a list of messages or events: 9:30 AM today, Yesterday or Tomorrow, Friday within six days on either side, then 12 Mar. */
export function formatWhen(m: Moment | Day, locale = 'en-US', now = today()) {
  const d = dayOf(m), ago = daysBetween(d, now), word = (n: number) => { const w = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(n, 'day'); return w[0].toUpperCase() + w.slice(1) }
  if (ago === 0) return m.length > 10 ? formatTime(m, locale) : word(0)
  if (Math.abs(ago) === 1) return word(-ago)
  return Math.abs(ago) < 7 ? new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(toDate(d)) : formatDay(d, locale, { day: 'numeric', month: 'short', ...(d.slice(0, 4) !== now.slice(0, 4) && { year: 'numeric' }) })
}
