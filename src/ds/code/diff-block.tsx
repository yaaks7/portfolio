'use client'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { diff, diffWords } from '../lib/diff'
import { useText } from '../lib/text'
import { colorize, type Piece } from './highlight'

type Line = { kind: 'same' | 'add' | 'del'; text: string; /** Line number, before and after. */ a?: number; b?: number; /** Parts that changed, as positions. */ marks?: [number, number][] }
const AROUND = 3

function compare(before: string, after: string): Line[] {
  let a = 0, b = 0
  const lines: Line[] = diff(before.split('\n'), after.split('\n')).map((c) => ({ kind: c.kind, text: c.item, a: c.kind === 'add' ? undefined : ++a, b: c.kind === 'del' ? undefined : ++b }))
  // A removed line next to an added one is often the same line, edited. Then only the words that moved are marked.
  for (let i = 0; i < lines.length;) {
    if (lines[i].kind === 'same') { i++; continue }
    let j = i
    while (lines[j] && lines[j].kind !== 'same') j++
    const out = lines.slice(i, j).filter((l) => l.kind === 'del'), into = lines.slice(i, j).filter((l) => l.kind === 'add')
    let from = 0
    for (const l of out) {
      let best = -1, share = 0.4, parts: ReturnType<typeof diffWords> = []
      for (let k = from; k < into.length; k++) {
        const p = diffWords(l.text, into[k].text), s = p.reduce((n, c) => n + (c.kind === 'same' ? c.item.trim().length : 0), 0) / Math.max(1, l.text.trim().length, into[k].text.trim().length)
        if (s > share) { best = k; share = s; parts = p }
      }
      if (best < 0) continue
      from = best + 1
      for (const [line, kind] of [[l, 'del'], [into[best], 'add']] as const) { let at = 0; line.marks = []; for (const p of parts) { if (p.kind !== 'same' && p.kind !== kind) continue; if (p.kind === kind) line.marks.push([at, at + p.item.length]); at += p.item.length } }
    }
    i = j
  }
  return lines
}
/** Cuts colored pieces where a mark starts or ends. */
function cut(pieces: Piece[], marks: [number, number][] = []) {
  const out: { text: string; cls: string; on: boolean }[] = []
  let at = 0
  for (const [text, cls] of pieces) {
    const stops = [...new Set([at, at + text.length, ...marks.flat().filter((m) => m > at && m < at + text.length)])].sort((x, y) => x - y)
    for (let i = 1; i < stops.length; i++) out.push({ text: text.slice(stops[i - 1] - at, stops[i] - at), cls, on: marks.some(([s, e]) => stops[i - 1] >= s && stops[i] <= e) })
    at += text.length
  }
  return out
}

/**
 * Code before and after, line by line.
 * @use What the agent wants to change in a file, the correction of an exercise.
 * @avoid A sentence: use TextDiff. Code that did not change: use CodeBlock.
 * @example
 * <DiffBlock title="kelly.py" lang="python" before={`def kelly(p, b):
 *     return p - (1 - p) / b
 *
 * print(kelly(0.55, 1))`} after={`def kelly(p, b):
 *     # never less than nothing
 *     return max(0, p - (1 - p) / b)
 *
 * print(kelly(0.55, 1))`} actions={<Button size="sm">Keep it</Button>} />
 */
export function DiffBlock({ before, after, lang, title, actions, maxHeight }: {
  before: string
  after: string
  /** Same names as CodeBlock. */
  lang?: string
  /** Name of the file. */
  title: string
  /** Buttons in the title bar: keep, undo. */
  actions?: ReactNode
  /** Pixels. The rest scrolls inside. */
  maxHeight?: number
}) {
  const text = useText(), old = before.replace(/\n$/, ''), next = after.replace(/\n$/, ''), key = `${old}\0${next}`
  const lines = useMemo(() => compare(old, next), [old, next])
  const [colored, setColored] = useState<{ key: string; a: Piece[][]; b: Piece[][] } | null>(null), [open, setOpen] = useState<{ key: string; at: number[] }>({ key, at: [] })
  useEffect(() => { let live = true; Promise.all([colorize(old, lang), colorize(next, lang)]).then(([a, b]) => { if (live && a && b) setColored({ key, a, b }) }, () => {}); return () => { live = false } }, [key, lang]) // eslint-disable-line react-hooks/exhaustive-deps
  const pieces = (l: Line): Piece[] => (colored?.key === key ? (l.b ? colored.b[l.b - 1] : colored.a[l.a! - 1]) : undefined) ?? [[l.text, '']]
  const plus = lines.filter((l) => l.kind === 'add').length, minus = lines.filter((l) => l.kind === 'del').length
  // Long parts that did not change are folded, a few lines around each change stay.
  const near = lines.map((_, i) => lines.slice(Math.max(0, i - AROUND), i + AROUND + 1).some((l) => l.kind !== 'same')), rows: ReactNode[] = []
  let hide = false
  lines.forEach((l, i) => {
    if (near[i]) hide = false
    else if (i === 0 || near[i - 1]) {
      const end = near.indexOf(true, i), size = (end < 0 ? lines.length : end) - i
      hide = size > 2 && !(open.key === key && open.at.includes(i))
      if (hide) rows.push(<button key={`fold${i}`} type="button" className="ds-diff-fold" onClick={() => setOpen({ key, at: [...(open.key === key ? open.at : []), i] })}>{text.showLines(size)}</button>)
    }
    if (hide) return
    rows.push(
      <span key={i} className="ds-code-line ds-diff-line" data-change={l.kind === 'same' ? undefined : l.kind}>
        <span className="ds-diff-n" aria-hidden="true">{l.b ?? l.a}</span><span className="ds-diff-sign" aria-hidden="true">{l.kind === 'add' ? '+' : l.kind === 'del' ? '\u2212' : ''}</span>
        {l.kind !== 'same' && <span className="ds-sr">{l.kind === 'add' ? text.added : text.removed}: </span>}
        {cut(pieces(l), l.marks).map((p, k) => (p.on ? <mark key={k} className={p.cls}>{p.text}</mark> : p.cls ? <span key={k} className={p.cls}>{p.text}</span> : p.text))}{'\n'}
      </span>,
    )
  })
  return (
    <div className="ds-codeblock ds-diff" data-title="">
      <div className="ds-codeblock-top"><span className="ds-truncate">{title}</span><span className="ds-diff-count"><span data-change="add">+{plus} <span className="ds-sr">{text.added}</span></span> <span data-change="del">{'\u2212'}{minus} <span className="ds-sr">{text.removed}</span></span></span><div>{actions}</div></div>
      <pre className="ds-code" tabIndex={0} aria-label={title} role="region" style={{ maxHeight }}><code>{rows}</code></pre>
    </div>
  )
}
