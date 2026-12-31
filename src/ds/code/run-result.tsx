'use client'
import { Check, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Loader } from '../components/feedback/loader'
import { useText } from '../lib/text'

export type Test = {
  /** The call, or what is checked in a few words. */
  name: string
  ok: boolean
  /** What the code gave. */
  got?: string
  /** What was expected. Shown when the test fails. */
  want?: string
}

/**
 * What came out of a run: tests, printed text, or the error.
 * @use Under a CodeEditor.
 * @avoid The result of an action of the app: use notify. The steps of the agent: use ToolCall.
 * @example
 * <RunResult tests={[{ name: 'kelly(0.55, 1.0)', ok: true, got: '0.10' }, { name: 'kelly(0.40, 2.0)', ok: true, got: '0.10' }, { name: 'kelly(0.30, 1.0)', ok: false, got: '-0.40', want: '0' }]} />
 * <RunResult output={'stake 0.10\ngrowth 0.005'} time="0.2 s" />
 * <RunResult error={'line 4, in kelly\nZeroDivisionError: division by zero'} />
 */
export function RunResult({ tests, output, error, time, running, empty }: {
  tests?: Test[]
  /** What the code printed. */
  output?: string
  /** What stopped it, as the language says it. */
  error?: string
  /** How long it took, with its unit. */
  time?: string
  running?: boolean
  /** Before the first run. By default nothing shows. */
  empty?: ReactNode
}) {
  const text = useText(), passed = tests?.filter((t) => t.ok).length ?? 0, nothing = !tests?.length && output === undefined && !error
  if (nothing && !running && !empty) return null
  const title = error ? text.stoppedOn : tests?.length ? text.testsPass(passed, tests.length) : output !== undefined ? (output ? text.printed : text.noOutput) : empty
  return (
    <div className="ds-run" data-running={running || undefined}>
      <p className="ds-run-title" role="status" data-bad={(!running && (!!error || (!!tests && passed < tests.length))) || undefined}>{running ? <><Loader size={14} />{text.running}</> : title}{!running && time && <span className="ds-run-time">{time}</span>}</p>
      {!running && tests && tests.length > 0 && (
        <ul className="ds-list-reset ds-run-tests">
          {tests.map((t, i) => <li key={i} data-ok={t.ok || undefined}>{t.ok ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}<span className="ds-run-name">{t.name}<span className="ds-sr">, {t.ok ? text.right : text.wrong}</span></span>{(t.got !== undefined || t.want !== undefined) && <span className="ds-run-got">{t.ok || t.want === undefined ? t.got : text.gotWant(t.got ?? text.none, t.want)}</span>}</li>)}
        </ul>
      )}
      {!running && (error || output) && <pre className="ds-run-text" tabIndex={0} role="region" aria-label={error ? text.stoppedOn : text.printed} data-bad={error ? '' : undefined}>{error ?? output}</pre>}
    </div>
  )
}
