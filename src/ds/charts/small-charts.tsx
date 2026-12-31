'use client'
import { useId } from 'react'
import { useText } from '../lib/text'
import { ChartFrame, ink, type ChartBase } from './frame'

/**
 * A trend the size of a word.
 * @use In a table, a list, next to a number.
 * @avoid Reading exact values: use LineChart. Comparing two sparklines: each one has its own scale.
 * @example
 * <Sparkline label="Visits, last 12 weeks" values={[4, 6, 5, 8, 7, 9, 12, 10, 13, 12, 16, 18]} />
 * <Sparkline label="Sleep, last 7 nights" values={[7.4, 7.1, 6.8, 6.9, 6.1, 5.8, 5.6]} tone="alert" />
 */
export function Sparkline({ label, values, width = 120, height = 32, tone }: {
  /** Read aloud with the first and the last value. */
  label: string
  values: number[]
  width?: number
  height?: number
  /** alert: the trend is a problem. */
  tone?: 'alert'
}) {
  const text = useText()
  if (values.length < 2) return null
  const lo = Math.min(...values), hi = Math.max(...values), pts = values.map((v, i) => [3 + (i / (values.length - 1)) * (width - 8), 4 + (1 - (hi === lo ? 0.5 : (v - lo) / (hi - lo))) * (height - 8)]), [x, y] = pts[pts.length - 1]
  return (
    <svg className="ds-spark" data-tone={tone} width={width} height={height} role="img" aria-label={`${label}. ${text.from} ${values[0]} ${text.to} ${values[values.length - 1]}`}>
      <polyline points={pts.map((p) => p.map((v) => v.toFixed(1)).join()).join(' ')} /><circle cx={x} cy={y} r={2.5} />
    </svg>
  )
}

/**
 * The parts of one total.
 * @use A budget, a portfolio, time spent. Five parts at most: the smallest ones go together.
 * @avoid Comparing amounts that do not add up: use BarChart. Shares that change over time: use BarChart with `parts`.
 * @example
 * <ShareChart label="Where the week goes" data={[{ label: 'Work', value: 41 }, { label: 'Sleep', value: 52 }, { label: 'Learning', value: 14 }, { label: 'Sport', value: 5 }, { label: 'Friends', value: 11 }, { label: 'Transport', value: 6 }, { label: 'Cooking', value: 4 }]} format={(v) => `${v} h`} />
 */
export function ShareChart({ data, format = String, ...frame }: Omit<ChartBase, 'height'> & {
  data: { label: string; value: number }[]
  format?: (value: number) => string
}) {
  const text = useText(), sorted = [...data].filter((d) => d.value > 0).sort((a, b) => b.value - a.value), total = sorted.reduce((s, d) => s + d.value, 0)
  const rest = sorted.slice(4), list = sorted.length > 5 ? [...sorted.slice(0, 4), { label: text.other, value: rest.reduce((s, d) => s + d.value, 0) }] : sorted
  return (
    <ChartFrame {...frame} isEmpty={!total}>
      <div className="ds-share" aria-hidden="true">{list.map((d, i) => <i key={d.label} className="ds-ink" style={{ flexGrow: d.value, background: sorted.length > 5 && i === 4 ? 'var(--ds-chart-other, var(--ds-edge))' : ink(i) }} />)}</div>
      <ul className="ds-share-list ds-list-reset">
        {list.map((d, i) => <li key={d.label}><i className="ds-ink" style={{ background: sorted.length > 5 && i === 4 ? 'var(--ds-chart-other, var(--ds-edge))' : ink(i) }} aria-hidden="true" /><span>{d.label}{sorted.length > 5 && i === 4 && <small> {rest.map((r) => r.label).join(', ')}</small>}</span><span>{format(d.value)}</span><strong>{Math.round((d.value / total) * 100)}%</strong></li>)}
      </ul>
    </ChartFrame>
  )
}

/**
 * A level between two ends, with its limit.
 * @use A level that goes up and down: risk taken, battery, storage, noise.
 * @avoid Something that ends at 100%: use Progress. A value without a limit: use Stat.
 * @example
 * <Gauge label="Storage" value={62} format={(v) => `${v}%`} />
 * <Gauge label="Risk taken" value={17.2} max={25} limit={20} format={(v) => `${v}%`} />
 * <Gauge label="Noise" value={84} max={120} limit={70} format={(v) => `${v} dB`} />
 */
export function Gauge({ label, value, min = 0, max = 100, limit, format = String, size = 200 }: {
  label: string
  value: number
  min?: number
  max?: number
  /** Above it, the gauge turns to the alert color. */
  limit?: number
  format?: (value: number) => string
  /** Width in pixels. */
  size?: number
}) {
  const text = useText(), id = useId(), r = 88, turn = (v: number) => Math.max(0, Math.min(1, (v - min) / (max - min))), at = (k: number, radius: number) => { const a = Math.PI * (0.83 + k * 1.34); return [100 + radius * Math.cos(a), 100 + radius * Math.sin(a)] }
  const arc = (k: number) => { const [x0, y0] = at(0, r), [x1, y1] = at(k, r); return `M${x0} ${y0}A${r} ${r} 0 ${k * 1.34 > 1 ? 1 : 0} 1 ${x1} ${y1}` }, over = limit !== undefined && value > limit
  const tick = limit !== undefined && [at(turn(limit), r - 9), at(turn(limit), r + 9)]
  return (
    <div className="ds-gauge" style={{ width: size }} role="meter" aria-labelledby={id} aria-valuenow={value} aria-valuemin={min} aria-valuemax={max} aria-valuetext={`${format(value)}${limit === undefined ? '' : `, ${text.limit} ${format(limit)}`}`} data-over={over || undefined}>
      <svg viewBox="0 0 200 152" aria-hidden="true"><path className="ds-gauge-track" d={arc(1)} />{turn(value) > 0 && <path className="ds-gauge-fill" d={arc(turn(value))} />}{tick && <line className="ds-gauge-limit" x1={tick[0][0]} y1={tick[0][1]} x2={tick[1][0]} y2={tick[1][1]} />}</svg>
      <div className="ds-gauge-words"><p className="ds-title-2">{format(value)}</p><p id={id}>{label}</p>{limit !== undefined && <p className="ds-small">{text.limit} {format(limit)}</p>}</div>
    </div>
  )
}
