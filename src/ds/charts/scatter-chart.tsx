'use client'
import { scaleLinear } from 'd3-scale'
import { useMemo, useRef, type PointerEvent } from 'react'
import { useSize } from '../lib/use-size'
import { ChartFrame, hue, room, Tip, useCursor, type ChartBase } from './frame'

export type Dot = { x: number; y: number; label: string; /** Name of its group. Three at most. */ group?: string }

/**
 * Shows if two measures move together.
 * @use Price and size, sleep and mood, effort and result.
 * @avoid A value over time: use LineChart. A handful of points: use DataTable.
 * @example
 * <ScatterChart label="Sleep and mood, last 12 days" xLabel="Hours of sleep" yLabel="Mood out of 10" data={[[5.1, 3], [5.8, 4], [6.2, 6], [6.4, 5], [6.9, 6], [7, 8], [7.2, 7], [7.5, 7], [7.9, 9], [8.1, 8], [8.4, 9], [9.2, 7]].map(([x, y], i) => ({ x, y, label: `Day ${i + 1}` }))} />
 */
export function ScatterChart({ data, xLabel, yLabel, formatX = String, formatY = String, height = 300, ...frame }: ChartBase & {
  data: Dot[]
  /** What each axis measures, with its unit. */
  xLabel: string
  yLabel: string
  formatX?: (v: number) => string
  formatY?: (v: number) => string
}) {
  const box = useRef<HTMLDivElement>(null), { width } = useSize(box), list = useMemo(() => [...data].sort((a, b) => a.x - b.x), [data]), groups = [...new Set(data.map((d) => d.group).filter((g): g is string => !!g))].slice(0, 3), { at, setAt, leave, keys } = useCursor(list.length)
  const bottom = height - 46, domain = (v: number[]) => { const lo = Math.min(...v), hi = Math.max(...v), m = (hi - lo || 1) * 0.06; return [lo - m, hi + m] }
  const y = scaleLinear().domain(domain(list.map((d) => d.y))).nice(4).range([bottom, 30]), left = room(list.length ? y.ticks(4).map(formatY) : []), x = scaleLinear().domain(domain(list.map((d) => d.x))).range([left + 8, width - 12])
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top, gap = (d: Dot) => Math.hypot(x(d.x) - mx, y(d.y) - my)
    const near = list.reduce((best, d, i) => (gap(d) < gap(list[best]) ? i : best), 0)
    setAt(gap(list[near]) < 48 ? near : null)
  }
  const read = (d?: Dot) => (d ? `${d.label}, ${xLabel} ${formatX(d.x)}, ${yLabel} ${formatY(d.y)}` : ''), shown = at ?? 0
  return (
    <ChartFrame {...frame} height={height} isEmpty={!list.length} legend={groups.map((name) => ({ name }))} mark="dot" table={{ head: ['', xLabel, yLabel], rows: list.map((d) => [d.label, formatX(d.x), formatY(d.y)]) }}>
      <div ref={box} className="ds-plot-box" style={{ height }}>
        {width > 0 && <>
          <svg width={width} height={height} role="slider" aria-label={frame.label} aria-valuemin={0} aria-valuemax={list.length - 1} aria-valuenow={shown} aria-valuetext={read(list[shown])} {...keys} onPointerMove={move} onPointerDown={move} onPointerLeave={leave}>
            {y.ticks(4).map((t) => <g key={t}><line className="ds-chart-grid" x1={left} x2={width} y1={y(t)} y2={y(t)} /><text className="ds-axis" x={left - 10} y={y(t)} dy=".35em" textAnchor="end">{formatY(t)}</text></g>)}
            {x.ticks(Math.max(3, Math.floor(width / 110))).map((t) => <text key={t} className="ds-axis" x={x(t)} y={bottom + 20} textAnchor="middle">{formatX(t)}</text>)}
            <text className="ds-axis" x={0} y={12}>{yLabel}</text><text className="ds-axis" x={width} y={height - 6} textAnchor="end">{xLabel}</text>
            {list.map((d, i) => <circle key={i} className="ds-dot" data-series={d.group ? Math.max(0, groups.indexOf(d.group)) + 1 : undefined} cx={x(d.x)} cy={y(d.y)} r={at === i ? 7 : 5} fill={hue(d.group ? Math.max(0, groups.indexOf(d.group)) : 0)} />)}
          </svg>
          {at !== null && <Tip x={x(list[at].x)} y={Math.max(4, y(list[at].y) - 40)} flip={x(list[at].x) > width * 0.6} title={list[at].label} rows={[{ name: xLabel, value: formatX(list[at].x) }, { name: yLabel, value: formatY(list[at].y) }]} />}
        </>}
      </div>
    </ChartFrame>
  )
}
