'use client'
import type { CSSProperties, ReactNode } from 'react'
import { useText } from '../../lib/text'
import { cx } from '../../lib/cx'

/**
 * A label, a big value, a short note.
 * @use The few numbers a screen is about.
 * @avoid Many values: use KeyValue or DataTable. A number that needs its past: use LineChart, with a Stat as its header.
 * @example
 * <Stat label="Sleep" value="7 h 24" note="22 min more than last week" />
 * <Stat label="Water" value="0.8 L" note="Far from the 2 L goal" tone="alert" />
 */
export function Stat({ label, value, note, tone, hero }: {
  label: string
  /** Leave it out while it loads: the place is kept. */
  value?: ReactNode
  note?: ReactNode
  tone?: 'accent' | 'alert'
  /** The one number the screen is about. Use it as the `header` of the signature chart. */
  hero?: boolean
}) {
  const text = useText()
  return (
    <div className="ds-stat" data-tone={tone} data-hero={hero || undefined}>
      <p className="ds-stat-label">{label}</p>
      <p className={cx('ds-stat-value', hero ? 'ds-figure' : 'ds-title-2')} style={typeof value === 'string' || typeof value === 'number' ? { '--ds-chars': String(value).length } as CSSProperties : undefined}>{(value === false ? undefined : value) ?? <><span className="ds-skeleton" /><span className="ds-sr">{text.loading}</span></>}</p>
      {note && <p className="ds-stat-note ds-small">{note}</p>}
    </div>
  )
}
