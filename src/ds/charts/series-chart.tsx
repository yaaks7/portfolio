'use client'
import { scaleLinear } from 'd3-scale'
import { useMemo, useRef, type PointerEvent } from 'react'
import { useText } from '../lib/text'
import { useSize } from '../lib/use-size'
import { ChartFrame, hue, pick, room, Tip, useCursor, wholeTicks, type ChartBase } from './frame'

export type Series = { name: string; values: (number | null)[] }
export type SeriesChartProps = ChartBase & {
  /** Labels of the horizontal axis, one per value: days, months, steps. */
  x: string[]
  /** One to five. More than five: keep the four that matter and add up the rest as "Other". */
  series: Series[]
  /** Fills under the line. For one amount that starts at zero: a stock, a volume of water. */
  area?: boolean
  /** A dashed line with its name: a target, a limit, an average. */
  goal?: { value: number; label: string }
  format?: (value: number) => string
  /** Shorter format for the axis. */
  formatTick?: (value: number) => string
  /** Most labels on the horizontal axis. Without it, as many as there is room for. */
  xTicks?: number
}

/**
 * Several lines on one scale, with their names at the end.
 * @use Comparing two to five things over time, or one thing with its target.
 * @avoid Two units on the same chart: draw two charts. One line that is the subject of the screen: use LineChart with `signature`.
 * @example
 * <SeriesChart label="Hours of practice" x={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} series={[{ name: 'Piano', values: [12, 14, 11, 18, 21, 24] }, { name: 'Drums', values: [8, 7, 9, 8, 12, 11] }, { name: 'Singing', values: [2, 3, 3, 5, 4, 6] }]} />
 * @example
 * <SeriesChart area label="Water in the tank" x={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} series={[{ name: 'Litres', values: [820, 760, 690, 910, 870, 640, 580] }]} goal={{ value: 500, label: 'Refill' }} format={(v) => `${number(v)} L`} />
 */
export function SeriesChart({ x, series: all, area, goal, format = String, formatTick = format, xTicks, height = 280, ...frame }: SeriesChartProps) {
  const text = useText(), box = useRef<HTMLDivElement>(null), { width } = useSize(box), series = all.slice(0, 5), n = x.length
  const { at, setAt, leave, keys } = useCursor(n)
  const g = useMemo(() => {
    const ys = series.flatMap((s) => s.values).filter((v): v is number => v !== null), more = goal ? [goal.value] : []
    if (!width || !ys.length || n < 2) return null
    const lo = Math.min(...ys, ...more, ...(area ? [0] : [])), hi = Math.max(...ys, ...more)
    const named = series.length > 1, right = named ? Math.min(width * 0.3, room(series.map((s) => s.name)) + 6) : 16, top = 14, bottom = height - 30
    const y = scaleLinear().domain(lo === hi ? [lo - 1, hi + 1] : [lo, hi]).nice(4).range([bottom, top]), ticks = wholeTicks(y.ticks(4), [...ys, ...more]), left = room(ticks.map(formatTick)), px = (i: number) => left + (i / (n - 1)) * (width - left - right)
    const paths = series.map((s) => { let d = '', up = true; s.values.forEach((v, i) => { if (v === null) { up = true; return } d += `${up ? 'M' : 'L'}${px(i).toFixed(1)} ${y(v).toFixed(1)}`; up = false }); return d })
    // Names at the end of the lines, pushed apart when two lines end at the same place.
    const names = named ? series.map((s, i) => ({ i, name: s.name, y: y(s.values.filter((v) => v !== null).at(-1) ?? 0) })).sort((a, b) => a.y - b.y) : []
    for (let i = 1; i < names.length; i++) names[i].y = Math.max(names[i].y, names[i - 1].y + 18)
    const over = names.length ? names[names.length - 1].y - bottom : 0
    if (over > 0) for (let i = names.length - 1; i >= 0; i--) names[i].y = Math.min(names[i].y, bottom - (names.length - 1 - i) * 18)
    // The name of the goal goes to the side where the lines leave it the most room.
    const goalAt = goal ? y(goal.value) - 11 : 0, wide = goal ? room([`${goal.label}, ${format(goal.value)}`]) + 8 : 0
    const free = (from: number, to: number) => Math.min(...series.flatMap((s) => s.values.map((v, i) => (v === null || px(i) < from - 12 || px(i) > to + 12 ? Infinity : Math.abs(y(v) - goalAt)))))
    const goalEnd = !!goal && free(width - right - wide, width - right) > free(left, left + wide) + 6
    return { goalEnd, y, px, left, right, top, bottom, paths, names, ticks }
  }, [width, height, n, all, goal, area])
  const move = (e: PointerEvent<SVGSVGElement>) => { if (g) setAt(Math.round(((e.clientX - e.currentTarget.getBoundingClientRect().left - g.left) / (width - g.left - g.right)) * (n - 1))) }
  const shown = at ?? n - 1, read = (i: number) => `${x[i]}, ${series.map((s) => `${s.name} ${s.values[i] === null || s.values[i] === undefined ? text.none : format(s.values[i]!)}`).join(', ')}`
  return (
    <ChartFrame {...frame} height={height} isEmpty={n < 2 || !series.length} legend={series} mark="line" table={{ head: ['', ...series.map((s) => s.name)], rows: x.map((d, i) => [d, ...series.map((s) => (s.values[i] == null ? '' : format(s.values[i]!)))]) }}>
      <div ref={box} className="ds-plot-box" style={{ height }}>
        {g && <>
          {area && <i className="ds-area ds-ink" aria-hidden="true" style={{ clipPath: `path("${g.paths[0]}L${g.px(n - 1)} ${g.y(Math.max(0, g.y.domain()[0]))}L${g.px(0)} ${g.y(Math.max(0, g.y.domain()[0]))}Z")` }} />}
          <svg width={width} height={height} role="slider" aria-label={frame.label} aria-valuemin={0} aria-valuemax={n - 1} aria-valuenow={shown} aria-valuetext={read(shown)} {...keys} onPointerMove={move} onPointerDown={move} onPointerLeave={leave}>
            {g.ticks.map((t) => <g key={t}><line className="ds-chart-grid" x1={g.left} x2={width - g.right} y1={g.y(t)} y2={g.y(t)} /><text className="ds-axis" x={g.left - 10} y={g.y(t)} dy=".35em" textAnchor="end">{formatTick(t)}</text></g>)}
            {pick(x, width - g.left - g.right, xTicks).map((i) => <text key={i} className="ds-axis" x={g.px(i)} y={height - 6} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{x[i]}</text>)}
            {goal && <line className="ds-goal" x1={g.left} x2={width - g.right} y1={g.y(goal.value)} y2={g.y(goal.value)} />}
            {series.map((s, i) => s.values.map((v, k) => v != null && s.values[k - 1] == null && s.values[k + 1] == null && <circle key={`${i}-${k}`} cx={g.px(k)} cy={g.y(v)} r={3} fill={hue(i)} />))}
            {g.paths.map((d, i) => <path key={i} className="ds-series" data-series={i + 1} d={d} stroke={hue(i)} />)}
            {goal && <text className="ds-axis ds-goal-name" x={g.goalEnd ? width - g.right - 4 : g.left + 4} textAnchor={g.goalEnd ? 'end' : 'start'} y={g.y(goal.value) - 7}>{`${goal.label}, ${format(goal.value)}`}</text>}
            {g.names.map((m) => <text key={m.i} className="ds-axis ds-series-name" x={width - g.right + 10} y={m.y} dy=".35em">{m.name}</text>)}
            {at !== null && <><line className="ds-chart-cursor" x1={g.px(at)} x2={g.px(at)} y1={g.top} y2={g.bottom} />{series.map((s, i) => s.values[at] != null && <circle key={i} className="ds-dot" cx={g.px(at)} cy={g.y(s.values[at]!)} r={4.5} fill={hue(i)} />)}</>}
          </svg>
          {at !== null && <Tip x={g.px(at)} y={g.top} flip={at > n / 2} title={x[at]} rows={series.map((s, i) => ({ name: series.length > 1 ? s.name : undefined, color: hue(i), line: i + 1, value: s.values[at] == null ? text.none : format(s.values[at]!) }))} />}
        </>}
      </div>
    </ChartFrame>
  )
}
