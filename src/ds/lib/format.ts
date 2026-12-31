const MINUS = '\u2212'
const clean = (s: string) => s.replace(/-/g, MINUS)

type Opts = { locale?: string; currency?: string; digits?: number; signed?: boolean }

/** 1842.1 gives $1,842.10. With `signed`, +$1,842.10. Negative values use a real minus sign. */
export const money = (v: number, { locale = 'en-US', currency = 'USD', digits = 2, signed }: Opts = {}) =>
  clean(new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits, signDisplay: signed ? 'exceptZero' : 'auto' }).format(v))

/** 0.0145 gives 1.45%. */
export const percent = (v: number, { locale = 'en-US', digits = 1, signed }: Opts = {}) =>
  clean(new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits, signDisplay: signed ? 'exceptZero' : 'auto' }).format(v))

/** 50000 gives 50,000. */
export const number = (v: number, { locale = 'en-US', digits, signed }: Opts = {}) =>
  clean(new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits ?? 2, signDisplay: signed ? 'exceptZero' : 'auto' }).format(v))

/** 2400000 gives 2.4 MB. */
export const fileSize = (bytes: number, { locale = 'en-US' }: Pick<Opts, 'locale'> = {}) => {
  const step = Math.min(Math.floor(Math.log10(Math.max(bytes, 1)) / 3), 4)
  return new Intl.NumberFormat(locale, { style: 'unit', unit: ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'][step], unitDisplay: 'short', maximumFractionDigits: 1 }).format(bytes / 1000 ** step)
}

/** Minutes in hours: 468 gives 7 h 48, 45 gives 45 min, 120 gives 2 h. */
export const duration = (minutes: number) => { const m = Math.round(minutes), h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`) : `${r} min` }

/** A place in a sound or a film, from seconds: 75 gives 1:15, 3723 gives 1:02:03. */
export const clock = (seconds: number) => { const n = Math.max(0, Math.floor(seconds)), h = Math.floor(n / 3600), m = Math.floor(n / 60) % 60; return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(n % 60).padStart(2, '0')}` }
