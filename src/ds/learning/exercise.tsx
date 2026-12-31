'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { useText } from '../lib/text'

/**
 * Something to do: the question, the place to answer, hints one at a time, then the answer.
 * @use The practice of a lesson. In `Tabs`, give them `keep`, so that the answer stays. The place to answer is a CodeEditor, a field, or a Quiz.
 * @avoid Questions with ready answers and nothing else: use Quiz alone.
 * @example
 * <Exercise title="Your turn" text={<>Write <Code>kelly(p, b)</Code>. When the edge is negative, the answer is to bet nothing.</>}
 *   hints={['What does the formula give when p is 0.3?', 'Compare it with zero before you return it.']}
 *   answer={<CodeBlock lang="python" code="return max(0, p - (1 - p) / b)" />}
 *   actions={<Button variant="primary" icon={<Play />}>Run the tests</Button>}
 *   result={<RunResult tests={[{ name: 'kelly(0.55, 1.0)', ok: true, got: '0.10' }, { name: 'kelly(0.30, 1.0)', ok: false, got: '-0.40', want: '0' }]} />}>
 *   <CodeEditor title="kelly.py" lang="python" lines={4} defaultValue={'def kelly(p, b):\n    q = 1 - p\n    return p - q / b\n'} />
 * </Exercise>
 */
export function Exercise({ title, text: words, children, result, hints = [], answer, actions, solved }: {
  /** "Your turn", or what people build. On a phone it is all that says that the text is over. */
  title: ReactNode
  /** What to do, in one or two sentences. */
  text?: ReactNode
  /** The place to answer. */
  children: ReactNode
  /** What the answer gave: a RunResult, a sentence. It comes under the buttons, so that they do not move when it changes. */
  result?: ReactNode
  /** From the vaguest to the clearest. */
  hints?: ReactNode[]
  /** Hidden until the person asks. */
  answer?: ReactNode
  /** The button that checks the answer. */
  actions?: ReactNode
  /** Replaces the hints: what to say once it is right. */
  solved?: ReactNode
}) {
  const text = useText(), [seen, setSeen] = useState(0), [shown, setShown] = useState(false), help = useRef<HTMLOListElement>(null), end = useRef<HTMLDivElement>(null)
  // What was asked for can open under the window. The last hint takes its button away, so the keyboard goes to the hint.
  useEffect(() => { const last = help.current?.lastElementChild as HTMLElement | null; if (!last) return; if (document.activeElement === document.body) last.focus({ preventScroll: true }); last.scrollIntoView({ block: 'nearest' }) }, [seen])
  useEffect(() => { if (shown) end.current?.scrollIntoView({ block: 'nearest' }) }, [shown])
  return (
    <section className="ds-exercise">
      <header><h2 className="ds-title-3">{title}</h2>{words && <p>{words}</p>}</header>
      {children}
      <div className="ds-exercise-actions">
        {actions}
        {!solved && seen < hints.length && <Button onClick={() => setSeen(seen + 1)}>{seen ? text.nextHint : text.hint}</Button>}
        {answer && <Button aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? text.hideAnswer : text.showAnswer}</Button>}
      </div>
      {result}
      <div className="ds-exercise-help" role="status">
        {solved ? <p className="ds-exercise-solved">{solved}</p> : seen > 0 && <ol ref={help} className="ds-list-reset">{hints.slice(0, seen).map((h, i) => <li key={i} tabIndex={-1}><span>{text.hint} {i + 1}</span><div>{h}</div></li>)}</ol>}
      </div>
      {shown && <div ref={end} className="ds-exercise-answer">{answer}</div>}
    </section>
  )
}
