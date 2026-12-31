'use client'
import { useEffect, useState, type ReactNode } from 'react'
import { CopyButton } from '../components/actions/copy-button'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'
import { colorize, type Piece } from './highlight'

/**
 * Code to read and to copy.
 * @use Lessons, documentation, answers of the agent. The background stays dark in every mode.
 * @avoid Code the user writes: use the code editor. The same thing for several tools or languages: use CodeTabs. One word in a sentence: use Code.
 * @example
 * <CodeBlock title="kelly.py" lang="python" marked={[3]} code={`def kelly(p, b):
 *     # share of the capital to stake
 *     return max(0, p - (1 - p) / b)
 *
 * print(kelly(0.55, 1))`} />
 * @example
 * <CodeBlock lang="shell" code="npm install" />
 */
export function CodeBlock({ code, lang, title, numbers, marked = [], maxHeight, actions, className }: {
  code: string
  /** ts, tsx, js, jsx, python, sql, json, html, css, cpp, shell. Any other name shows plain text. */
  lang?: string
  /** Name of the file, or what the code does. */
  title?: string
  /** Shows line numbers. When the text next to it refers to lines. */
  numbers?: boolean
  /** Lines to notice, from 1. */
  marked?: number[]
  /** Pixels. The rest scrolls inside. */
  maxHeight?: number
  /** Buttons next to "Copy": run, open. */
  actions?: ReactNode
  className?: string
}) {
  const text = useText(), src = code.replace(/\n$/, ''), plain: Piece[][] = src.split('\n').map((l) => [[l, '']])
  const [seen, setSeen] = useState<{ src: string; lines: Piece[][] } | null>(null)
  useEffect(() => { let live = true; colorize(src, lang).then((l) => { if (live && l) setSeen({ src, lines: l }) }, () => {}); return () => { live = false } }, [src, lang])
  const lines = seen?.src === src ? seen.lines : plain
  return (
    <div className={cx('ds-codeblock', className)} data-title={title ? '' : undefined}>
      <div className="ds-codeblock-top">{title && <span className="ds-truncate">{title}</span>}<div>{actions}<CopyButton value={src} label={text.copyCode} iconOnly /></div></div>
      <pre className="ds-code" tabIndex={0} aria-label={title ?? lang} role="region" style={{ maxHeight }} data-numbers={numbers || undefined}>
        <code>{lines.map((l, i) => <span key={i} className="ds-code-line" data-marked={marked.includes(i + 1) || undefined}>{l.map(([s, c], k) => (c ? <span key={k} className={c}>{s}</span> : s))}{'\n'}</span>)}</code>
      </pre>
    </div>
  )
}

/**
 * Code inside a sentence.
 * @use A name, a command, a value to type.
 * @avoid More than a few words: use CodeBlock. Keys of the keyboard: use Kbd.
 * @example
 * <p>Set <Code>max_loss</Code> before you start.</p>
 */
export function Code({ children }: { children: ReactNode }) {
  return <code className="ds-code-word" data-short={(typeof children === 'string' && children.length <= 20) || undefined}>{children}</code>
}
