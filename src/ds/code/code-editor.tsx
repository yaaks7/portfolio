'use client'
import { Play } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'
import { useValue } from '../lib/use-value'
import type { Handle, Settings } from './editor/setup'

/**
 * Code people write. It does not run it: the app does, and shows the result in RunResult.
 * @use An exercise, a playground, a formula, a query, a settings file.
 * @avoid Code to read or to copy: use CodeBlock. A change to accept: use DiffBlock. A text: use RichEditor.
 * @example
 * const [code, setCode] = useState(`def kelly(p, b):
 *     # p: win chance, b: odds
 *     q = 1 - p
 *     return p - q / b
 * `)
 * <CodeEditor title="kelly.py" lang="python" value={code} onChange={setCode} onRun={() => {}} />
 */
export function CodeEditor({ title, value, defaultValue = '', onChange, lang, onRun, runButton = true, running, readOnly, numbers = true, wrap, lines = 6, maxHeight = 480, placeholder, actions, className }: {
  /** Name of the file, or what the code is for. Also its name for screen readers. */
  title: string
  value?: string
  /** The first code, when the app only reads it with `onChange`. */
  defaultValue?: string
  onChange?: (code: string) => void
  /** ts, tsx, js, jsx, python, sql, json, html, css, cpp. Any other name shows plain text. */
  lang?: string
  /** Adds the button "Run", and Ctrl or Cmd with Enter. */
  onRun?: () => void
  /** false when the button is somewhere else, such as in an Exercise. The keys still work. */
  runButton?: boolean
  running?: boolean
  readOnly?: boolean
  numbers?: boolean
  /** Long lines continue below instead of scrolling. For text such as Markdown. */
  wrap?: boolean
  /** Lines shown before it grows. */
  lines?: number
  /** Pixels. The rest scrolls inside. */
  maxHeight?: number
  placeholder?: string
  /** Small buttons on the right of the name: start again, a menu. */
  actions?: ReactNode
  className?: string
}) {
  const text = useText(), id = useId(), box = useRef<HTMLDivElement>(null), [code, setCode] = useValue(value, defaultValue, onChange), handle = useRef<Handle | null>(null), [ready, setReady] = useState(false)
  const settings: Settings = { lang, readOnly: !!readOnly, numbers, wrap: !!wrap, placeholder, attributes: { 'aria-label': title, 'aria-describedby': id, tabindex: '0', ...(readOnly && { 'aria-readonly': 'true' }) } }
  const now = useRef({ code, settings, setCode, onRun, running })
  useEffect(() => { now.current = { code, settings, setCode, onRun, running } })
  useEffect(() => {
    let live = true
    import('./editor/setup').then(({ createEditor }) => {
      if (!live || !box.current) return
      handle.current = createEditor(box.current, now.current.code, now.current.settings, {
        change: (c) => now.current.setCode(c),
        run: () => { if (!now.current.onRun) return false; if (!now.current.running) now.current.onRun(); return true },
      })
      setReady(true)
    }, () => {}) // Without the editor, the plain field below keeps working.
    return () => { live = false; handle.current?.destroy(); handle.current = null; setReady(false) }
  }, [])
  const key = JSON.stringify(settings)
  useEffect(() => { if (ready) handle.current?.set(now.current.settings) }, [key, ready])
  useEffect(() => { if (ready) handle.current?.write(code) }, [code, ready])
  return (
    <div className={cx('ds-codeblock ds-code-editor', className)} data-title="" data-numbers={numbers || undefined} style={{ '--lines': lines, '--max': `${maxHeight}px` } as React.CSSProperties}>
      <div className="ds-codeblock-top"><span className="ds-truncate">{title}</span><div>{actions}{onRun && runButton && <Button size="sm" icon={<Play />} loading={running} onClick={onRun}>{text.run}</Button>}</div></div>
      <div ref={box} className="ds-code-editor-box" />
      {!ready && <textarea className="ds-code" aria-label={title} value={code} readOnly={readOnly} placeholder={placeholder} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap={wrap ? 'soft' : 'off'} />}
      <p id={id} hidden>{readOnly ? '' : text.leaveEditor}{onRun && ` ${text.runKeys}`}</p>
    </div>
  )
}
