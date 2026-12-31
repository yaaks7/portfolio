'use client'
import { scaleLinear } from 'd3-scale'
import { useMemo, useRef, type PointerEvent } from 'react'
import { useSize } from '../lib/use-size'
import { ChartFrame, ink as print, pick, room, Tip, useCursor, wholeTicks, type ChartBase } from './frame'

export type Bar = {
  label: string
  /** One number, or one per name in `parts`. */
  value: number | number[]
}

/** quiet: not there yet, such as what is left to do. alert: what the user has to deal with. Without it, the colors of a series. */
export type Part = string | { name: string; tone?: 'quiet' | 'alert' }

/**
 * Compares amounts.
 * @use Spending by category, sales by month, votes. `across` when the names are long or when the order matters: put the largest first. Names that do not fit under the bars are left out, the pointer shows them all: with more than eight bars, give short ones, such as "12", and say what they count in `label`. `highlight` fades the other bars, so it is for one bar the text talks about, not for the current week: that is `now`.
 * @avoid A change over many days: use LineChart. Parts of one total: use ShareChart.
 * @example
 * <BarChart label="Rain by month" data={[{ label: 'Jan', value: 54 }, { label: 'Feb', value: 41 }, { label: 'Mar', value: 48 }, { label: 'Apr', value: 63 }, { label: 'May', value: 72 }, { label: 'Jun', value: 38 }]} format={(v) => `${v} mm`} />
 * @example
 * <BarChart across label="Spending in March" data={[{ label: 'Rent', value: 820 }, { label: 'Food', value: 312 }, { label: 'Transport', value: 96 }, { label: 'Books', value: 44 }]} format={(v) => money(v, { currency: 'EUR', digits: 0 })} highlight="Food" />
 * @example
 * <BarChart label="Orders" parts={['Shop', 'Online']} data={[{ label: 'Mon', value: [12, 20] }, { label: 'Tue', value: [9, 26] }, { label: 'Wed', value: [15, 18] }, { label: 'Thu', value: [11, 31] }, { label: 'Fri', value: [22, 38] }]} />
 * @example
 * <BarChart label="Distance by week" now="Week 8" parts={['Run', { name: 'Still to run', tone: 'quiet' }]} data={[{ label: 'Week 6', value: [48, 0] }, { label: 'Week 7', value: [52, 0] }, { label: 'Week 8', value: [22, 36] }]} format={(v) => `${v} km`} />
 */
export function BarChart({ data, parts: given = [], grouped, across, highlight, now, format = String, formatTick = format, height = 260, ...frame }: ChartBase & {
  data: Bar[]
  /** Names of the parts when each bar has several. Five at most. For a plan: what is done, then `{ name: 'Still to do', tone: 'quiet' }`. */
  parts?: Part[]
  /** Puts the parts side by side to compare them. Without it they are stacked and the total can be read. */
  grouped?: boolean
  /** Horizontal bars, with the value at the end of each. */
  across?: boolean
  /** Label of the bar the text talks about. The others step back. */
  highlight?: string
  /** Label of the current day, week or month: its name is in strong letters under the bar. The other bars stay as they are. */
  now?: string
  format?: (value: number) => string
  formatTick?: (value: number) => string
}) {
  const parts = given.map((p) => (typeof p === 'string' ? p : p.name)), ink = (k: number) => { const p = given[k], tone = typeof p === 'object' ? p.tone : undefined; return tone === 'quiet' ? 'var(--ds-chart-quiet, var(--ds-line))' : tone === 'alert' ? 'var(--ds-alert-fill)' : print(k) }, legend = parts.map((name, k) => ({ name, color: ink(k) }))
  const box = useRef<HTMLDivElement>(null), { width } = useSize(box), n = data.length, { at, setAt, leave, keys } = useCursor(n)
  const rows = useMemo(() => data.map((d) => { const v = Array.isArray(d.value) ? d.value.slice(0, 5) : [d.value]; return { label: d.label, v, total: v.reduce((a, b) => a + b, 0) } }), [data])
  const many = parts.length > 1, tops = rows.flatMap((r) => (grouped ? r.v : [r.total])), hi = Math.max(0, ...tops), lo = Math.min(0, ...tops)
  const table = { head: ['', ...(many ? parts : [frame.label])], rows: rows.map((r) => [r.label, ...r.v.map(format)]) }
  const read = (i: number) => `${rows[i].label}, ${many ? rows[i].v.map((v, k) => `${parts[k]} ${format(v)}`).join(', ') : format(rows[i].total)}`
  const tone = (r: { label: string }) => (highlight && r.label !== highlight ? 'back' : undefined)

  if (across) {
    const share = (v: number) => `${(Math.abs(v) / (hi - lo || 1)) * 100}%`, zero = (-lo / (hi - lo || 1)) * 100
    return (
      <ChartFrame {...frame} height={undefined} isEmpty={!n} legend={legend} table={many ? table : undefined}>
        <ul className="ds-bars ds-list-reset">
          {rows.map((r, i) => (
            <li key={i} data-tone={tone(r)}>
              <span className="ds-bars-name">{r.label}</span><span className="ds-bars-value">{format(r.total)}</span>
              <span className="ds-bars-track" aria-hidden="true">
                {grouped && many ? r.v.map((v, k) => <i key={k} className="ds-ink" style={{ width: share(v), background: ink(k) }} />) : <span style={{ marginLeft: `${r.total < 0 ? zero - (Math.abs(r.total) / (hi - lo)) * 100 : zero}%` }}>{r.v.map((v, k) => <i key={k} className="ds-ink" style={{ width: share(v), background: many ? ink(k) : undefined }} />)}</span>}
              </span>
              {many && <span className="ds-sr">{read(rows.indexOf(r))}</span>}
            </li>
          ))}
        </ul>
      </ChartFrame>
    )
  }

  const bottom = height - 30, y = scaleLinear().domain([lo, hi || 1]).nice(4).range([bottom, 14]), ticks = wholeTicks(y.ticks(4), rows.flatMap((r) => r.v)), left = room(ticks.map(formatTick)), step = n ? (width - left) / n : 0
  const px = (i: number) => left + step * (i + 0.5), named = new Set(n ? pick(rows.map((r) => r.label), width - left, Infinity, rows.findIndex((r) => r.label === now)) : [])
  const move = (e: PointerEvent<SVGSVGElement>) => setAt(Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left - left) / step))
  const shown = at ?? n - 1
  return (
    <ChartFrame {...frame} height={height} isEmpty={!n} legend={legend} table={table}>
      <div ref={box} className="ds-plot-box" style={{ height }}>
        {width > 0 && n > 0 && <>
          <svg width={width} height={height} role="slider" aria-label={frame.label} aria-valuemin={0} aria-valuemax={n - 1} aria-valuenow={shown} aria-valuetext={read(shown)} {...keys} onPointerMove={move} onPointerDown={move} onPointerLeave={leave}>
            {at !== null && <rect className="ds-bar-under" x={px(at) - step / 2} width={step} y={8} height={bottom - 8} />}
            {ticks.map((t) => <g key={t}><line className="ds-chart-grid" data-zero={t === 0 || undefined} x1={left} x2={width} y1={y(t)} y2={y(t)} /><text className="ds-axis" x={left - 10} y={y(t)} dy=".35em" textAnchor="end">{formatTick(t)}</text></g>)}
            {rows.map((r, i) => named.has(i) && <text key={i} className="ds-axis" data-now={r.label === now || undefined} x={Math.min(px(i), width - r.label.length * 3.8)} y={height - 6} textAnchor="middle">{r.label}</text>)}
          </svg>
          <div aria-hidden="true">{rows.map((r, i) => {
            let from = 0
            return (
              <span key={i} className="ds-bar" data-tone={tone(r)} style={{ left: px(i), '--step': `${step}px`, '--n': grouped ? r.v.length : 1, '--gap': grouped ? '2px' : '0px' } as never}>
                {r.v.map((v, k) => {
                  const a = grouped ? 0 : from, b = a + v
                  if (!grouped) from = b
                  const gap = !grouped && r.v.slice(k + 1).some((x) => x > 0) ? 2 : 0, top = y(Math.max(a, b)) + gap
                  const end = !v || (!grouped && r.v.slice(k + 1).some((x) => x * v > 0)) ? undefined : v > 0 ? 'up' : 'down'
                  return <i key={k} className="ds-ink" data-end={end} style={{ top, height: Math.max(0, Math.abs(y(a) - y(b)) - gap), left: `calc(${grouped ? k : 0} * 100% / var(--n))`, background: many ? ink(k) : undefined }} />
                })}
              </span>
            )
          })}</div>
          {at !== null && <Tip x={px(at)} y={8} flip={at > n / 2} title={rows[at].label} rows={many ? rows[at].v.map((v, k) => ({ name: parts[k], color: ink(k), value: format(v) })) : [{ value: format(rows[at].total) }]} />}
        </>}
      </div>
    </ChartFrame>
  )
}
