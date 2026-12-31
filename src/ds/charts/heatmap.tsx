'use client'
import { useText } from '../lib/text'
import { ChartFrame, Tip, useCursor, type ChartBase } from './frame'

/**
 * A table where the strength of the color is the value.
 * @use Finding when things happen: hours of the week, results by month and year.
 * @avoid Exact values: use DataTable. Fewer than about twenty values: use BarChart.
 * @example
 * <Heatmap label="When you study" rows={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} cols={['8', '10', '12', '14', '16', '18', '20', '22']} values={[[0, 1, 0, 0, 1, 3, 4, 2], [0, 0, 1, 0, 2, 3, 5, 3], [1, 0, 0, 0, 0, 2, 4, 4], [0, 1, 0, 0, 1, 4, 5, 1], [0, 0, 0, 1, 0, 1, 0, 0], [2, 4, 5, 3, 1, 0, 0, 0], [1, 3, 4, 2, 2, 1, 3, 1]]} format={(v) => `${v} h`} />
 */
export function Heatmap({ rows, cols, values, format = String, showValues, ...frame }: Omit<ChartBase, 'height'> & {
  rows: string[]
  cols: string[]
  /** One line per row. null when nothing was measured. */
  values: (number | null)[][]
  format?: (value: number) => string
  /** Writes the values in the cells. For large cells, such as months and years. */
  showValues?: boolean
}) {
  const text = useText(), w = cols.length, { at, setAt, leave, keys } = useCursor(rows.length * w, w), all = values.flat().filter((v): v is number => v !== null), hi = Math.max(...all, 0), lo = Math.min(...all, 0)
  const split = lo < 0, most = Math.max(hi, -lo) || 1, value = (i: number) => values[Math.floor(i / w)]?.[i % w] ?? null, say = (v: number | null) => (v === null ? text.none : format(v))
  const color = (v: number | null) => (v === null ? undefined : `color-mix(in oklab, var(${split && v < 0 ? '--ds-series-4' : '--ds-series-1'}) ${Math.round((Math.abs(v) / most) * 92 + (v ? 8 : 0))}%, var(--ds-hover))`)
  const shown = at ?? 0, first = Math.min(112, Math.max(44, Math.ceil(Math.max(...rows.map((r) => r.length)) * 7.2) + 10)) // Room for the longest name of a row.
  return (
    <ChartFrame {...frame} isEmpty={!all.length} table={{ head: ['', ...cols], rows: rows.map((r, i) => [r, ...cols.map((_, k) => say(values[i]?.[k] ?? null))]) }}>
      <div className="ds-heat" style={{ '--cols': w, '--first': `${first}px` } as never} role="slider" aria-label={frame.label} aria-valuemin={0} aria-valuemax={rows.length * w - 1} aria-valuenow={shown} aria-valuetext={`${rows[Math.floor(shown / w)]}, ${cols[shown % w]}, ${say(value(shown))}`} {...keys} onPointerLeave={leave}>
        {rows.map((r, i) => <div key={i} className="ds-heat-row"><span>{r}</span>{cols.map((c, k) => { const v = values[i]?.[k] ?? null; return <i key={k} data-none={v === null || undefined} data-at={at === i * w + k || undefined} data-strong={v !== null && Math.abs(v) / most > 0.55 || undefined} data-cold={(split && v !== null && v < 0) || undefined} style={{ backgroundColor: color(v) }} onPointerEnter={() => setAt(i * w + k)}>{showValues && v !== null && format(v)}</i> })}</div>)}
        <div className="ds-heat-row ds-heat-foot"><span />{cols.map((c, k) => <span key={k}>{c}</span>)}</div>
        {at !== null && <Tip x={`calc(var(--first) + (100% - var(--first)) * ${(at % w + 0.5) / w})`} y={`calc((100% - 26px) * ${Math.floor(at / w) / rows.length} - 62px)`} flip={at % w >= w / 2} title={`${rows[Math.floor(at / w)]}, ${cols[at % w]}`} rows={[{ value: say(value(at)) }]} />}
      </div>
    </ChartFrame>
  )
}
