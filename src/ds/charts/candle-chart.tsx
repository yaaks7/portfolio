'use client'
import { scaleLinear } from 'd3-scale'
import { useRef, type PointerEvent } from 'react'
import { useText } from '../lib/text'
import { useSize } from '../lib/use-size'
import { ChartFrame, pick, room, Tip, useCursor, type ChartBase } from './frame'

export type Candle = { x: string; open: number; high: number; low: number; close: number }

/**
 * Prices with their opening, highest, lowest and closing values. A hollow body went up, a full body went down.
 * @use A market, when the range of each day matters.
 * @avoid Anything that is not a price. The general direction: use LineChart.
 * @example
 * <CandleChart label="Price, last 12 days" data={[[90, 94, 88, 93], [93, 95, 91, 92], [92, 93, 86, 87], [87, 90, 85, 89], [89, 96, 89, 95], [95, 99, 94, 98], [98, 98, 92, 93], [93, 97, 92, 96], [96, 103, 95, 102], [102, 104, 99, 100], [100, 105, 99, 104], [104, 106, 101, 102]].map(([open, high, low, close], i) => ({ x: `Mar ${i + 1}`, open, high, low, close }))} />
 * @example
 * <CandleChart label="A trade, hour by hour" height={280} format={(v) => v.toFixed(1)} levels={[{ value: 88, label: 'Stop' }]}
 *   marks={[{ at: 2, label: 'Entry', value: 92.4 }, { at: 6, label: 'Exit', value: 97.2 }]}
 *   data={[[91, 93, 90, 92], [92, 94, 91, 91], [91, 93, 89, 93], [93, 95, 92, 94], [94, 96, 93, 96], [96, 98, 95, 95], [95, 99, 94, 97], [97, 98, 95, 96]].map(([open, high, low, close], i) => ({ x: `${9 + i}:00`, open, high, low, close }))} />
 */
export function CandleChart({ data, format = String, formatTick = format, xTicks, marks = [], levels = [], height = 320, ...frame }: ChartBase & {
  data: Candle[]
  /** Named moments, such as an entry and an exit: `at` is the place in `data`, `value` the price. Two, three at most. */
  marks?: { at: number; label: string; value: number }[]
  /** Prices to watch, drawn across: a stop, a target. */
  levels?: { value: number; label: string }[]
  format?: (value: number) => string
  formatTick?: (value: number) => string
  xTicks?: number
}) {
  const text = useText(), box = useRef<HTMLDivElement>(null), { width } = useSize(box), n = data.length, { at, setAt, leave, keys } = useCursor(n)
  const bottom = height - 30, top = marks.length ? 34 : 14, more = [...marks, ...levels].map((m) => m.value), y = scaleLinear().domain([Math.min(...data.map((d) => d.low), ...more), Math.max(...data.map((d) => d.high), ...more)]).nice(4).range([bottom, top]), right = room(n ? y.ticks(4).map(formatTick) : []) + 8, step = (width - right) / Math.max(n, 1), w = Math.max(1, Math.min(14, Math.floor(step * 0.62))), px = (i: number) => Math.round(step * (i + 0.5)) + 0.5
  const move = (e: PointerEvent<SVGSVGElement>) => setAt(Math.floor((e.clientX - e.currentTarget.getBoundingClientRect().left) / step))
  const parts = (d: Candle) => [[text.open_, d.open], [text.high, d.high], [text.low, d.low], [text.close_, d.close]] as [string, number][], shown = at ?? n - 1
  // The name of the first mark goes on its left when there is room, so that two marks close to each other can be read.
  const named = [...marks].filter((m) => m.at >= 0 && m.at < n).sort((a, b) => a.at - b.at).map((m, i) => { const label = width < 480 ? m.label : `${m.label}, ${format(m.value)}`, w = label.length * 7.4 + 12; return { ...m, label, left: i === 0 ? px(m.at) > w : px(m.at) + w > width - right } })
  const told = (i: number) => marks.filter((m) => m.at === i).map((m) => `${m.label} ${format(m.value)}`).join(', '), when = (i: number) => [data[i].x, told(i)].filter(Boolean).join(', ')
  return (
    <ChartFrame {...frame} height={height} isEmpty={!n} table={{ head: ['', text.open_, text.high, text.low, text.close_], rows: data.map((d, i) => [when(i), ...parts(d).map(([, v]) => format(v))]) }}>
      <div ref={box} className="ds-plot-box" style={{ height }}>
        {width > 0 && n > 0 && <>
          <svg width={width} height={height} role="slider" aria-label={[frame.label, ...levels.map((l) => `${l.label} ${format(l.value)}`)].join(', ')} aria-valuemin={0} aria-valuemax={n - 1} aria-valuenow={shown} aria-valuetext={`${when(shown)}, ${parts(data[shown]).map(([k, v]) => `${k} ${format(v)}`).join(', ')}`} {...keys} onPointerMove={move} onPointerDown={move} onPointerLeave={leave}>
            {y.ticks(4).map((t) => <g key={t}><line className="ds-chart-grid" x1={0} x2={width - right} y1={y(t)} y2={y(t)} /><text className="ds-axis" x={width} y={y(t)} dy=".35em" textAnchor="end">{formatTick(t)}</text></g>)}
            {at !== null && <line className="ds-chart-cursor" x1={px(at)} x2={px(at)} y1={top} y2={bottom} />}
            {named.map((m) => <line key={m.label} className="ds-chart-pin" x1={px(m.at)} x2={px(m.at)} y1={top - 18} y2={bottom} />)}
            {levels.map((l) => <line key={l.label} className="ds-goal" x1={0} x2={width - right} y1={y(l.value)} y2={y(l.value)} />)}
            {data.map((d, i) => { const head = y(Math.max(d.open, d.close)), h = Math.max(1, Math.abs(y(d.open) - y(d.close))); return <g key={i} className="ds-candle" data-up={d.close >= d.open || undefined}><line x1={px(i)} x2={px(i)} y1={y(d.high)} y2={y(d.low)} /><rect x={px(i) - w / 2} width={w} y={head} height={h} /></g> })}
            {named.map((m) => <g key={m.label}><circle className="ds-chart-dot" cx={px(m.at)} cy={y(m.value)} r={5} /><text className="ds-axis ds-goal-name" x={px(m.at) + (m.left ? -8 : 8)} y={top - 16} dy=".35em" textAnchor={m.left ? 'end' : 'start'}>{m.label}</text></g>)}
            {levels.map((l) => <text key={l.label} className="ds-axis ds-goal-name" x={4} y={y(l.value) - 7}>{`${l.label}, ${format(l.value)}`}</text>)}
            {pick(data.map((d) => d.x), width - right, xTicks).map((i) => <text key={i} className="ds-axis" x={i ? px(i) : 0} y={height - 6} textAnchor={i ? 'middle' : 'start'}>{data[i].x}</text>)}
          </svg>
          {at !== null && <Tip x={px(at)} y={marks.length ? top : 8} flip={at > n / 2} title={when(at)} rows={parts(data[at]).map(([name, v]) => ({ name, value: format(v) }))} />}
        </>}
      </div>
    </ChartFrame>
  )
}
