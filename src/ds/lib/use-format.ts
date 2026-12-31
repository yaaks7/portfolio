'use client'
import { useMemo } from 'react'
import { formatDay, formatPeriod, formatTime, formatWhen, timeAgo, type Day, type Moment } from './dates'
import { clock, duration, fileSize, money, number, percent } from './format'
import { useLocale } from './text'

type Opts = Omit<NonNullable<Parameters<typeof number>[1]>, 'locale'>
/** The formats with the `locale` of DesignSystem already in them. Use it in components: `const { money, day } = useFormat()`. */
export function useFormat() {
  const locale = useLocale()
  return useMemo(() => ({
    number: (v: number, o?: Opts) => number(v, { ...o, locale }),
    money: (v: number, o?: Opts) => money(v, { ...o, locale }),
    percent: (v: number, o?: Opts) => percent(v, { ...o, locale }),
    fileSize: (bytes: number) => fileSize(bytes, { locale }),
    duration,
    clock,
    day: (d: Day, options?: Intl.DateTimeFormatOptions) => formatDay(d, locale, options),
    period: (p: { from: Day; to: Day }) => formatPeriod(p, locale),
    time: (m: Moment) => formatTime(m, locale),
    /** `now` is a day, for a sample or a screen that does not show the present. */
    when: (m: Moment | Day, now?: Day) => formatWhen(m, locale, now),
    ago: (at: Date | number | string) => timeAgo(at, locale),
  }), [locale])
}
