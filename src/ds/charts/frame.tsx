'use client'
import { ChartSpline, Table2 } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { Placeholder } from '../components/feedback/placeholder'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'

/** What every chart accepts. */
export type ChartBase = {
  /** Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". */
  label: string
  /** Hides the title when the block around already says it. Screen readers still hear it. */
  hideLabel?: boolean
  height?: number
  loading?: boolean
  error?: string
  onRetry?: () => void
  empty?: { title: string; text?: string; action?: ReactNode }
  className?: string
}
export type Table = { head: string[]; rows: (string | number)[][] }
/** Colors follow the order of the series and never change when one is hidden. Five at most. */
export const hue = (i: number) => `var(--ds-series-${i + 1})`
/** How a surface of a series is filled: a color, or a print pattern in a style without colors. For the `background` of an HTML element. */
export const ink = (i: number) => `var(--ds-chart-ink-${i + 1})`

/** Room for the labels of an axis, from the longest one. */
export const room = (labels: string[]) => Math.ceil(Math.max(0, ...labels.map((l) => l.length)) * 7.8) + 14
/** Which labels fit under the chart, at a regular distance. The first one is always there, or `keep` when it is given. */
export function pick(labels: string[], width: number, most = Infinity, keep = 0) {
  const n = labels.length, fit = Math.max(1, Math.min(most, Math.floor(width / (Math.max(...labels.map((l) => l.length)) * 7.4 + 18)))), step = Math.max(1, Math.ceil((n - 1) / Math.max(1, fit - 1)))
  return labels.map((_, i) => i).filter((i) => i % step === Math.max(0, keep) % step)
}

/**
 * What is around every chart: title, legend, table for screen readers, loading, error and empty states.
 * @use A chart that the system does not have. Draw it inside. Lines and dots: SVG, with `hue(0)` to `hue(4)`. Bars and areas: HTML elements, with `ink(0)` to `ink(4)` as their `background`, so that a style without colors can print a pattern.
 * @avoid A chart the system has: they already contain it.
 * @example
 * <ChartFrame label="Hours by day" isEmpty={false} height={24} table={{ head: ['Day', 'Hours'], rows: [['Monday', '6'], ['Tuesday', '8']] }}>
 *   <svg viewBox="0 0 80 24" height="24" aria-hidden="true"><rect y="6" width="30" height="18" fill="var(--ds-series-1)" /><rect x="34" y="0" width="30" height="24" fill="var(--ds-series-1)" /></svg>
 * </ChartFrame>
 */
export function ChartFrame({ label, hideLabel, height, loading, error, onRetry, empty, isEmpty, className, legend, mark = 'fill', table, tone, children }: ChartBase & {
  tone?: 'normal' | 'alert'
  /** true when there is nothing to draw. */
  isEmpty: boolean
  legend?: { name: string; color?: string }[]
  /** What the legend shows: a filled surface, a line or a dot. */
  mark?: 'fill' | 'line' | 'dot'
  /** The same data in rows. A button shows it in place of the drawing. */
  table?: Table
  /** The drawing. It has the full width. */
  children: ReactNode
}) {
  const text = useText(), [asTable, setAsTable] = useState(false), failed = !!error, ok = !failed && !loading && !isEmpty
  return (
    <figure className={cx('ds-chart ds-plot', className)} data-tone={tone} aria-busy={loading || undefined}>
      <div className="ds-plot-top">
        <figcaption className={hideLabel ? 'ds-sr' : 'ds-title-4'}>{label}</figcaption>
        {legend && legend.length > 1 && ok && !asTable && <ul className="ds-legend ds-list-reset">{legend.map((l, i) => <li key={l.name}><i className="ds-ink" data-mark={mark} data-series={i + 1} style={{ background: l.color ?? (mark === 'fill' ? ink(i) : hue(i)) }} />{l.name}</li>)}</ul>}
        {table && ok && <IconButton size="sm" label={asTable ? text.chart : text.table} icon={asTable ? <ChartSpline /> : <Table2 />} onClick={() => setAsTable(!asTable)} />}
      </div>
      {failed ? <div className="ds-plot-state" style={{ minHeight: height }}><Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder></div>
        : loading ? <div className="ds-plot-wait" style={{ height: height ?? 180 }} role="status"><span className="ds-skeleton" /><span className="ds-sr">{text.loading}</span></div>
        : isEmpty ? <div className="ds-plot-state" style={{ minHeight: height }}><Placeholder kind="empty" title={empty?.title ?? text.empty} action={empty?.action}>{empty?.text}</Placeholder></div>
        : <>{asTable && table && (
          <div className="ds-table-box ds-plot-table" style={{ maxHeight: Math.max(height ?? 0, 220) }} tabIndex={0} role="group" aria-label={label}>
            <table className="ds-table"><thead><tr>{table.head.map((h, i) => <th key={i} scope="col" data-numeric={i > 0 || undefined}>{h}</th>)}</tr></thead>
              <tbody>{table.rows.map((r, i) => <tr key={i}>{r.map((c, k) => (k ? <td key={k} data-numeric>{c}</td> : <th key={k} scope="row">{c}</th>))}</tr>)}</tbody></table>
          </div>
        )}<div hidden={asTable}>{children}</div></>}
    </figure>
  )
}

/** A finger that goes up leaves the values on screen, until people touch something else. A mouse that leaves takes them away. */
export function useLeave(active: boolean, clear: () => void) {
  const now = useRef(clear); now.current = clear
  useEffect(() => {
    if (!active) return
    const out = (e: globalThis.PointerEvent) => { if (!(e.target as Element).closest?.('.ds-plot-box, .ds-heat')) now.current() }
    document.addEventListener('pointerdown', out); return () => document.removeEventListener('pointerdown', out)
  }, [active])
  return (e: PointerEvent) => { if (e.pointerType !== 'touch') clear() }
}

/** The lines of a grid. Things that are counted have no line at one half. */
export const wholeTicks = (ticks: number[], values: number[]) => { const whole = ticks.filter(Number.isInteger); return whole.length > 1 && values.every(Number.isInteger) ? whole : ticks }

/** One point under the pointer or the keyboard. Arrow keys move it, Escape leaves it. For a chart of your own inside ChartFrame too. */
export function useCursor(count: number, step = 1) {
  const [at, setAt] = useState<number | null>(null), clamp = (i: number) => Math.max(0, Math.min(count - 1, i))
  const onKeyDown = (e: KeyboardEvent) => {
    const now = at ?? count - 1, page = Math.max(1, Math.round(count / 10))
    const next = { ArrowLeft: at === null ? now : now - 1, ArrowRight: at === null ? now : now + 1, ArrowUp: now - step, ArrowDown: now + step, PageUp: now - page, PageDown: now + page, Home: 0, End: count - 1 }[e.key]
    if (e.key === 'Escape') return setAt(null)
    if (next === undefined) return
    e.preventDefault(); setAt(clamp(next))
  }
  const leave = useLeave(at !== null, () => setAt(null))
  return { at: at !== null && at < count ? at : null, leave, setAt: (i: number | null) => setAt(i === null ? null : clamp(i)), keys: { tabIndex: 0, onMouseDown: (e: { preventDefault: () => void }) => e.preventDefault(), onKeyDown, onBlur: () => setAt(null) } }
}

/** The small panel with the exact values. For a chart of your own inside ChartFrame too. */
export function Tip({ x, y, flip, title, rows }: { x: number | string; y: number | string; flip?: boolean; title: string; rows: { name?: string; value: string; color?: string; line?: number }[] }) {
  return (
    <div className="ds-chart-tip" data-flip={flip || undefined} style={{ left: x, top: y }} aria-hidden="true">
      <span>{title}</span>
      {rows.map((r, i) => (r.name ? <div key={i} className="ds-tip-row">{r.color && <i className="ds-ink" data-mark={r.line ? 'line' : 'fill'} data-series={r.line} style={{ background: r.color }} />}<span>{r.name}</span><strong>{r.value}</strong></div> : <strong key={i}>{r.value}</strong>))}
    </div>
  )
}
