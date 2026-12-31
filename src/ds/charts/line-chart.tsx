'use client'
import { scaleLinear } from 'd3-scale'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Placeholder } from '../components/feedback/placeholder'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'
import { isDark, readColor, readSheets, useLook } from '../lib/use-look'
import { useSize } from '../lib/use-size'
import { ChartFrame, useLeave } from './frame'
import { matters } from './matter'
import type { Reach, Roof, Spread } from './matter/types'

export type Point = { x: string; y: number }
export type LineChartProps = {
  /** What is measured and when: "Weight, last 90 days". Shown above the chart, or only read aloud with `header` or `signature`. */
  label: string
  /** Hides the title when the block around already says it. */
  hideLabel?: boolean
  data: Point[]
  formatY?: (y: number) => string
  /** Shorter format for the axis. */
  formatTick?: (y: number) => string
  height?: number
  /** Draws the matter of the style. One per screen, on the chart the screen is about. */
  signature?: boolean
  /** `recent` for time series, where now matters most. `even` for a function or a curve where the whole shape matters. */
  emphasis?: 'recent' | 'even'
  tone?: 'normal' | 'alert'
  /** Title and big number laid over the top left. The curve moves down to leave them free. */
  header?: ReactNode
  /** Labels on chosen points. "high" finds the highest point. A number, with `signature`, also draws a dotted line down to the axis. */
  marks?: { at: number | 'high' | 'low'; label: string }[]
  /** The value to reach, as a dashed line with its name: `goal={{ value: 210, label: 'Goal, 3 h 30' }}`. */
  goal?: { value: number; label: string }
  /** Turns the axis over, so that a curve that goes up is always good news: a pace, a delay, a weight to lose. Say it in `note`. */
  lowIsBetter?: boolean
  /** One line under the curve that explains how to read it. */
  note?: string
  /** Number of labels on the horizontal axis. 0 hides it. */
  xTicks?: number
  loading?: boolean
  error?: string
  onRetry?: () => void
  empty?: { title: string; text?: string; action?: ReactNode }
  className?: string
}

const average = (ys: number[], span: number) => {
  let sum = 0
  return ys.map((y, i) => { sum += y; if (i >= span) sum -= ys[i - span]; return sum / Math.min(i + 1, span) })
}

/**
 * How one thing changes over time.
 * @use Weight, money, temperature, visits: a value with a date. With `signature`, it carries the light of the style, once per screen.
 * @avoid Comparing categories: use BarChart. Several lines: use SeriesChart. A trend inside a table or a list: use Sparkline.
 * @example
 * <LineChart label="Steps, last week" height={240} xTicks={3} data={[{ x: 'Mon', y: 6200 }, { x: 'Tue', y: 8100 }, { x: 'Wed', y: 7400 }, { x: 'Thu', y: 9800 }, { x: 'Fri', y: 9100 }, { x: 'Sat', y: 12400 }, { x: 'Sun', y: 10900 }]} formatY={(v) => number(v)} />
 * @example
 * <LineChart lowIsBetter label="Time on 10 km, last six races" height={240} xTicks={2} note="Higher is faster" goal={{ value: 50, label: 'Goal, 50 min' }} data={[{ x: 'May', y: 58 }, { x: 'Jun', y: 57 }, { x: 'Jul', y: 55 }, { x: 'Aug', y: 56 }, { x: 'Sep', y: 53 }, { x: 'Oct', y: 52 }]} formatY={(v) => `${v} min`} />
 * @example
 * <LineChart label="Loading" data={[]} loading height={200} />
 * @example
 * <LineChart label="Weight" data={[]} height={200} empty={{ title: 'Not enough data', text: 'The curve starts after two entries.' }} />
 * @example
 * <LineChart label="Weight" data={[]} height={200} error="The scale did not answer." onRetry={() => {}} />
 */
export function LineChart({
  label, hideLabel, data, formatY = String, formatTick = formatY, height = 320, signature, emphasis = 'recent', tone = 'normal',
  header, marks = [], goal, lowIsBetter, note, xTicks = 0, loading, error, onRetry, empty, className,
}: LineChartProps) {
  const text = useText(), id = useId()
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), head = useRef<HTMLDivElement>(null)
  const { width } = useSize(box), headSize = useSize(head), look = useLook(box)
  const [at, setAt] = useState<number | null>(null), leave = useLeave(at !== null, () => setAt(null))
  const repaint = useRef<((focus?: number) => void) | null>(null), eye = useRef<number | undefined>(undefined)
  const [painted, setPainted] = useState(false), [beside, setBeside] = useState(false), [spread, setSpread] = useState<Spread>(), [roof, setRoof] = useState<Roof>(), [reach, setReach] = useState<Reach>()
  const ready = !loading && !error && data.length > 1

  const named = marks.map((m) => m.at).join()
  const sign = lowIsBetter ? -1 : 1, target = goal?.value, aimed = goal ? goal.label.length * 7.2 + 10 : 0
  const pinned = !!signature && marks.some((m) => typeof m.at === 'number')

  // Some styles put the header next to the curve, others over it.
  useEffect(() => { if (box.current) setBeside(getComputedStyle(box.current).getPropertyValue('--ds-chart-head').trim() === 'beside') }, [look, ready])
  const under = beside && headSize.height && !(width - headSize.width > 480), tall = under ? Math.max(height, headSize.height + 24 + 22 + 150 + (xTicks ? 72 : note ? 40 : 20)) : height

  const g = useMemo(() => {
    if (!ready || !width) return null
    const height = tall
    const ys = data.map((d) => d.y * sign), n = data.length, aim = target === undefined ? undefined : target * sign
    const all = aim === undefined ? ys : [...ys, aim], lo = Math.min(...all), hi = Math.max(...all), best = ys.indexOf(Math.max(...ys)), worst = ys.indexOf(Math.min(...ys)), high = lowIsBetter ? worst : best, low = lowIsBetter ? best : worst
    const most = signature && spread ? spread(Infinity, height) : 0 // Room for a matter that goes above and below the curve.
    const haze = (i: number) => (signature && reach && emphasis === 'recent' ? reach(i / (n - 1), Math.min(height, width * 0.45)) : 0)
    const right = width < 480 ? 70 : 84, foot = most + (xTicks ? (note ? 60 : 34) + (signature ? 12 : 0) : note ? 40 : 20), x1 = width - right
    const scale = scaleLinear().domain(lo === hi ? [lo - 1, hi + 1] : [lo, hi]).nice(4)
    const [d0, d1] = scale.domain(), bottom = height - foot
    // Push the curve down just enough to stay clear of the header.
    let top = most + (pinned ? 56 : 36)
    const aside = beside && !under && !!headSize.height, hb = aside ? 0 : headSize.height + 24, hr = headSize.width + 56, x0 = aside ? hr + 8 : 0, wide = x1 - x0
    const labels = named.split(',').map((m) => (m === 'high' ? high : m === 'low' ? low : m ? Number(m) : -1))
    if (headSize.height && !aside) ys.forEach((y, i) => {
      const told = labels.includes(i), name = most + haze(i) + (told ? (pinned ? 56 : 40) : 0) // A mark needs room for its name.
      if ((i / (n - 1)) * wide > hr + name) return
      const k = (d1 - (told ? Math.max(...ys.filter((_, j) => (roof && j <= i) || (Math.abs(j - i) / (n - 1)) * wide <= 45), y) : y)) / (d1 - d0)
      if (k < 1) top = Math.max(top, (hb + 14 + name - k * bottom) / (1 - k))
    })
    // On a phone the header takes the whole width: the curve and its light start under it.
    if (headSize.height && (under || width < 560)) top = Math.max(top, hb + most + haze(0) + (labels.some((i) => i >= 0 && (i / (n - 1)) * wide < hr) ? 56 : aim === undefined ? 22 : 36))
    top = Math.min(top, bottom - 60)
    scale.range([bottom, top])
    const px = (i: number) => x0 + (i / (n - 1)) * wide, len = Math.max(2, Math.round(wide))
    const sample = (v: number[], f: (y: number) => number = scale) => Float32Array.from({ length: len }, (_, x) => {
      const p = (x / (len - 1)) * (n - 1), a = Math.floor(p), b = Math.min(a + 1, n - 1)
      return f(v[a] + (v[b] - v[a]) * (p - a))
    })
    const swing = ys.map((_, i) => { const w = ys.slice(Math.max(0, i - 5), i + 1); return Math.max(...w) - Math.min(...w) })
    const unit = (bottom - top) / (d1 - d0)
    // The name of the goal goes to the end of the line where the curve is further away, and on its other side.
    let mark: { y: number; from: number; end: boolean; under: boolean } | undefined
    if (aim !== undefined) {
      const y = scale(aim), from = aside ? x0 : headSize.height && y < hb + 14 ? hr : 0, away = (i: number) => scale(ys[i]) - y, a = Math.ceil(((from - x0 + 60) / wide) * (n - 1)), b = Math.floor(((wide - 60) / wide) * (n - 1)), end = Math.abs(away(b)) > Math.abs(away(a))
      const under = away(end ? b : a) < 0
      // How far the curve stays from the name, at one end of the line and on one side of it. 0 when it crosses the name.
      const free = (end: boolean, under: boolean) => {
        const left = end ? x1 - aimed : from + (signature && !aside && !from ? 26 : 0), high = under ? y + 4 : y - 24
        let least = Infinity
        for (let x = left; x <= left + aimed; x += 3) { const p = Math.max(0, Math.min(n - 1.001, ((x - x0) / wide) * (n - 1))), k = Math.floor(p), c = scale(ys[k] + (ys[k + 1] - ys[k]) * (p - k)); least = Math.min(least, Math.max(high - c, c - high - 20, 0)) }
        return high + 20 > bottom + 8 ? -1 : least
      }
      const places = ([[end, under], [!end, under], [end, !under], [!end, !under]] as const).map(([end, under]) => ({ end, under, free: free(end, under) }))
      const best = places.find((p) => p.free >= 6) ?? places.reduce((a, b) => (b.free > a.free ? b : a))
      mark = { y, from, end: best.end, under: best.under }
    }
    // Fewer figures on the axis when the curve is squeezed: 24 pixels at least between two.
    let ticks = scale.ticks(4)
    for (let k = 3; k > 0 && ticks.length > 1 && ((bottom - top) / (d1 - d0)) * (ticks[1] - ticks[0]) < 24; k--) ticks = scale.ticks(k)
    return {
      ys, high, low, n, mark, top, bottom, x0, x1, scale, px, ticks,
      line: ys.map((y, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${scale(y).toFixed(1)}`).join(''),
      curve: sample(ys),
      strands: [1 / 15, 2 / 15, 1 / 4, 2 / 5].map((r) => sample(average(ys, Math.max(2, Math.round(n * r))))),
      swing: sample(average(swing, 11), (y) => y * unit),
    }
  }, [ready, width, data, tall, beside, under, xTicks, note, named, pinned, signature, emphasis, spread, roof, reach, sign, lowIsBetter, target, aimed, headSize.width, headSize.height])

  useEffect(() => {
    const el = canvas.current, load = look.style && matters[look.style]
    if (!el || !g || !signature || !load) { setPainted(false); return }
    let live = true
    repaint.current = null
    load().then(({ matter, spread: next, roof: above, reach: wide, follows }) => {
      if (!live) return
      setRoof(() => above); setReach(() => wide)
      if (next !== spread) return setSpread(() => next) // Placed again with this room, then drawn.
      const dpr = Math.min(devicePixelRatio || 1, 2), ctx = el.getContext('2d')!
      el.width = width * dpr; el.height = tall * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const paint = (focus?: number) => { ctx.clearRect(0, 0, width, tall); matter(ctx, {
        width, height: tall, dpr, curve: g.curve, strands: g.strands, swing: g.swing, x0: g.x0, floor: xTicks || note ? g.bottom + 6 : tall, emphasis, alert: tone === 'alert', place: 'chart',
        sheets: readSheets(el), color: readColor(el, tone === 'alert' ? '--ds-alert' : '--ds-matter'), dark: isDark(readColor(el, '--ds-bg')), focus,
      }) }
      paint()
      if (follows) repaint.current = paint
      setPainted(true)
    }).catch(() => live && setPainted(false)) // The plain line stays visible.
    return () => { live = false }
  }, [g, look, signature, emphasis, tone, width, tall, xTicks, note])

  // A matter that follows the pointer: its focus slides to the date someone points at, and comes back.
  useEffect(() => {
    const paint = repaint.current
    if (!paint || !g || (at === null && eye.current === undefined)) return
    const end = g.curve.length - 1, from = eye.current ?? end, to = at === null ? end : g.px(at) - g.x0, began = performance.now(), quick = matchMedia('(prefers-reduced-motion: reduce)').matches
    let id = 0
    const step = () => {
      const k = quick ? 1 : Math.min(1, (performance.now() - began) / 180), here = from + (to - from) * (1 - (1 - k) ** 3)
      eye.current = at === null && k === 1 ? undefined : here
      paint(eye.current)
      if (k < 1) id = requestAnimationFrame(step)
    }
    step()
    return () => cancelAnimationFrame(id)
  }, [at, g])

  /** Top edge of what a matter fills above the curve. */
  const lid = useMemo(() => (g && roof && signature && painted && emphasis === 'recent' ? roof(g.curve) : null), [g, roof, signature, painted, emphasis])

  const plain = !signature && !header, frame = { label, hideLabel, height, loading, error, onRetry, empty, className, tone }
  if (plain && (error || loading || data.length < 2)) return <ChartFrame {...frame} isEmpty={data.length < 2}>{null}</ChartFrame>
  if (error) return <div className={cx('ds-chart', className)} style={{ height }}><Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder></div>
  if (!loading && data.length < 2) return <div className={cx('ds-chart', className)} style={{ height }}><Placeholder kind="empty" title={empty?.title ?? text.empty} action={empty?.action}>{empty?.text}</Placeholder></div>

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!g) return
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left
    setAt(Math.max(0, Math.min(g.n - 1, Math.round((x / (g.x1 - g.x0)) * (g.n - 1)))))
  }
  const key = (e: KeyboardEvent) => {
    if (!g) return
    const now = at ?? g.n - 1, page = Math.max(1, Math.round(g.n / 10))
    const next = { ArrowLeft: now - 1, ArrowDown: now - 1, ArrowRight: now + 1, ArrowUp: now + 1, PageDown: now - page, PageUp: now + page, Home: 0, End: g.n - 1 }[e.key]
    if (e.key === 'Escape') return setAt(null)
    if (next === undefined) return
    e.preventDefault()
    setAt(Math.max(0, Math.min(g.n - 1, next)))
  }
  const place = (m: LineChartProps['marks'] extends (infer M)[] | undefined ? M : never) =>
    m.at === 'high' ? g!.high : m.at === 'low' ? g!.low : m.at
  /** Top of the matter over a point: the matter follows the average of the values around it. */
  const crest = (at: number) => {
    const x = Math.max(0, Math.min(g!.curve.length - 1, Math.round(at - g!.x0))), y = g!.curve[x]
    if (lid) return Math.min(y, lid[x])
    if (signature && painted && reach && emphasis === 'recent') return y - reach(x / (g!.curve.length - 1), Math.min(tall, width * 0.45))
    if (!signature || !painted || !spread) return y
    const near = g!.curve.slice(Math.max(0, x - 14), x + 15)
    return Math.min(y - 4, near.reduce((a, b) => a + b, 0) / near.length - spread(g!.swing[x], tall))
  }
  /** Top of the curve under a name that is centered on a point. On a slope, the name goes over the highest part that it covers. */
  const above = (i: number, name: string) => { const half = Math.ceil(name.length * 3.7 + 6); return Math.min(crest(g!.px(i)), ...Array.from({ length: half + 1 }, (_, k) => crest(g!.px(i) - half + k * 2))) }
  /** A low point is named under the line, where there is room: above it, the name would lie on the two sides of the curve. */
  const hollow = (i: number, name: string) => { const y = g!.scale(g!.ys[i]), half = name.length * 3.7 + 6; return !signature && g!.bottom - y > 16 && g!.ys.every((v, k) => Math.abs(g!.px(k) - g!.px(i)) > half || g!.scale(v) <= y) && g!.ys.some((v, k) => Math.abs(g!.px(k) - g!.px(i)) <= half && g!.scale(v) < y - 4) }
  const last = data.length - 1, shown = at ?? last

  const drawing = (
      <div ref={box} className="ds-chart-box" data-aside={(g && g.x0 > 0) || undefined} style={{ height: tall, '--x0': `${g?.x0 ?? 0}px` } as never}>
        {signature && <canvas ref={canvas} className="ds-chart-matter" aria-hidden="true" />}
        {loading && <div className="ds-chart-loading"><span className="ds-skeleton" /><span className="ds-sr" role="status">{text.loading}</span></div>}
        {g && <>
          <svg className="ds-chart-svg" width={width} height={tall} aria-hidden="true">
            {!signature && g.ticks.map((t) => <line key={t} className="ds-chart-grid" x1={g.x0} x2={g.x1} y1={g.scale(t)} y2={g.scale(t)} />)}
            {g.mark && <line className="ds-goal" x1={g.mark.from} x2={g.x1} y1={g.mark.y} y2={g.mark.y} />}
            <path className="ds-chart-line" d={g.line} />
            {at === null && pinned && marks.map((m) => typeof m.at === 'number' && <line key={m.label} className="ds-chart-pin" x1={g.px(m.at)} x2={g.px(m.at)} y1={above(m.at, m.label) - 24} y2={g.bottom} />)}
            {at === null && (lid || (reach && painted && emphasis === 'recent')) && marks.map((m) => { const i = place(m), y = g.scale(g.ys[i]); return typeof m.at !== 'number' && y - crest(g.px(i)) > 14 && <line key={m.label} className="ds-chart-pin" x1={g.px(i)} x2={g.px(i)} y1={above(i, m.label) - 8} y2={y} /> })}
            {/* A matter with a width softens the curve: a dot shows where the named point really is. */}
            {at === null && signature && painted && spread && marks.map((m) => typeof m.at !== 'number' && <circle key={m.label} className="ds-chart-dot" cx={g.px(place(m))} cy={g.scale(g.ys[place(m)])} r={3.5} />)}
            {at !== null && <><line className="ds-chart-cursor" x1={g.px(at)} x2={g.px(at)} y1={g.top - 12} y2={g.bottom} /><circle className="ds-chart-dot" cx={g.px(at)} cy={g.scale(g.ys[at])} r={5} /></>}
          </svg>
          {g.ticks.map((t) => <span key={t} className="ds-chart-tick" style={{ top: g.scale(t) }}>{formatTick(t * sign || 0)}</span>)}
          {g.mark && goal && at === null && <span className="ds-chart-goal" data-under={g.mark.under || undefined} data-end={g.mark.end || undefined} style={g.mark.end ? { right: width - g.x1, top: g.mark.y } : { left: g.mark.from || undefined, top: g.mark.y }}>{goal.label}</span>}
          {xTicks > 0 && Array.from({ length: xTicks }, (_, k) => {
            const i = Math.round((k / Math.max(xTicks - 1, 1)) * last)
            return <span key={k} className="ds-chart-x" data-up={note ? '' : undefined} data-side={k === 0 ? 'start' : k === xTicks - 1 ? 'end' : undefined} style={{ left: g.px(i) }}>{data[i].x}</span>
          })}
          {at === null && marks.map((m) => { const i = place(m), half = m.label.length * 3.7, below = hollow(i, m.label); return <span key={m.label} className="ds-chart-mark" data-under={below || undefined} data-pin={(pinned && typeof m.at === 'number') || undefined} style={{ left: Math.max(g.x0 + half + (signature ? 26 : 0), Math.min(g.px(i), g.x1 - half)), top: below ? g.scale(g.ys[i]) : above(i, m.label) }}>{m.label}</span> })}
          {at !== null && <div className="ds-chart-tip" data-flip={g.px(at) > g.x1 * 0.7 || undefined} style={{ left: g.px(at), top: Math.max(8, g.scale(g.ys[at]) - 64) }}><span>{data[at].x}</span><strong>{formatY(data[at].y)}</strong></div>}
          <div
            className="ds-chart-hit" style={{ left: g.x0, width: g.x1 - g.x0 }} role="slider" tabIndex={0} aria-label={label} aria-describedby={id}
            aria-valuemin={0} aria-valuemax={last} aria-valuenow={shown} aria-valuetext={`${data[shown].x}, ${formatY(data[shown].y)}`}
            onPointerMove={move} onPointerDown={move} onPointerLeave={leave} onKeyDown={key} onBlur={() => setAt(null)}
          />
          <p id={id} className="ds-sr">{`${text.from} ${data[0].x} ${text.to} ${data[last].x}. ${text.high} ${formatY(data[g.high].y)}. ${text.low} ${formatY(data[g.low].y)}.${goal ? ` ${goal.label}.` : ''}${emphasis === 'even' ? '' : ` ${text.last} ${formatY(data[last].y)}.`}`}</p>
        </>}
        {header && <div ref={head} className="ds-chart-head">{header}</div>}
        {note && !loading && <p className="ds-chart-note ds-small" data-under={xTicks > 0 || undefined}>{note}</p>}
      </div>
  )
  if (plain) return <ChartFrame {...frame} isEmpty={false} table={{ head: ['', label], rows: data.map((d) => [d.x, formatY(d.y)]) }}>{drawing}</ChartFrame>
  return <figure className={cx('ds-chart', className)} data-signature={signature || undefined} data-painted={painted || undefined} data-tone={tone} aria-busy={loading || undefined}>{drawing}</figure>
}
