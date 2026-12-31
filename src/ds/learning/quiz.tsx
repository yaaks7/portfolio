'use client'
import { Check, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { useText } from '../lib/text'

export type Question = {
  id: string
  title: ReactNode
  options: { label: ReactNode; /** Why this one is wrong. Shown when it was chosen. */ why?: ReactNode }[]
  /** Place of the right option, from 0. Several places for several answers. */
  answer: number | number[]
  /** Shown once the question is checked. */
  text?: ReactNode
}
const answers = (q: Question) => (Array.isArray(q.answer) ? q.answer : [q.answer])

/**
 * Questions with ready answers, one at a time, each with its explanation. The result lists what was missed, with the answer given and the right one.
 * @use At the end of a lesson, to check what stays.
 * @avoid An exam where answers come at the end, or an opinion: use a Form with RadioGroup.
 * @example
 * <Quiz label="Check" questions={[
 *   { id: 'a', title: 'You win 55% of the time and double your stake. What share do you bet?', answer: 1, text: 'The edge is 0.55 − 0.45, so 10% of the capital.', options: [{ label: '5%' }, { label: '10%' }, { label: '55%', why: 'That is how often you win, not how much you gain.' }] },
 *   { id: 'b', title: 'What makes the best stake smaller?', answer: [0, 2], text: 'Both make the edge smaller, or less sure.', options: [{ label: 'Lower odds' }, { label: 'A larger capital', why: 'The stake is a share, so its size does not matter.' }, { label: 'A win chance you only guess' }] },
 * ]} />
 */
export function Quiz({ label, questions, level = 2, onAnswer, onEnd, onRestart }: {
  /** Read by screen readers. */
  label: string
  questions: Question[]
  /** 3 when a Section around it has its own title. */
  level?: 2 | 3
  /** After each question. */
  onAnswer?: (id: string, right: boolean) => void
  /** After the last one, with the number of right answers. */
  onEnd?: (right: number) => void
  /** "Start again". The next answers call `onAnswer` too. */
  onRestart?: () => void
}) {
  const text = useText(), id = useId(), [at, setAt] = useState(0), [picked, setPicked] = useState<number[]>([]), [checked, setChecked] = useState(false), [missed, setMissed] = useState<Record<string, number[]>>({}), title = useRef<HTMLHeadingElement>(null), moved = useRef(false)
  // The next question takes the focus, so that a screen reader reads it.
  useEffect(() => { if (moved.current) title.current?.focus({ preventScroll: true }) }, [at])
  const go = (n: number) => { moved.current = true; setAt(n); setPicked([]); setChecked(false) }
  const q = questions[at], right = questions.length - Object.keys(missed).length, said = (x: Question, n: number[]) => n.map((i, k) => <span key={i}>{k > 0 && ', '}{x.options[i].label}</span>), Title = `h${level}` as const
  if (!q) return (
    <section className="ds-quiz" aria-label={label}>
      <Title ref={title} tabIndex={-1} className="ds-title-3">{text.score(right, questions.length)}</Title>
      {right < questions.length && <ul className="ds-quiz-missed ds-list-reset" aria-label={text.toReview}>{questions.filter((x) => missed[x.id]).map((x) => <li key={x.id}><span>{x.title}</span><span>{text.yourAnswer}{text.colon} {said(x, missed[x.id])}</span><span>{text.rightOne}{text.colon} {said(x, answers(x))}</span></li>)}</ul>}
      <div><Button onClick={() => { setMissed({}); onRestart?.(); go(0) }}>{text.reset}</Button></div>
    </section>
  )
  const good = answers(q), many = Array.isArray(q.answer), ok = picked.length === good.length && picked.every((p) => good.includes(p)), last = at === questions.length - 1
  const check = () => { if (!picked.length) return; setChecked(true); if (!ok) setMissed({ ...missed, [q.id]: picked }); onAnswer?.(q.id, ok) }
  return (
    <section className="ds-quiz" aria-label={label}>
      <p className="ds-quiz-at">{text.question} {at + 1} {text.of} {questions.length}</p>
      <Title ref={title} tabIndex={-1} id={`${id}-q`} className="ds-title-4">{q.title}</Title>
      {many && <p className="ds-quiz-many">{text.several}</p>}
      <div role={many ? 'group' : 'radiogroup'} aria-labelledby={`${id}-q`} className="ds-quiz-options">
        {q.options.map((o, i) => {
          const on = picked.includes(i), state = !checked ? undefined : good.includes(i) ? (on ? 'right' : 'missed') : on ? 'wrong' : undefined
          return (
            <label key={i} className="ds-quiz-option" data-on={on || undefined} data-state={state}>
              <input type={many ? 'checkbox' : 'radio'} name={`${id}-${q.id}`} checked={on} disabled={checked} onChange={(e) => setPicked(many ? (e.target.checked ? [...picked, i] : picked.filter((p) => p !== i)) : [i])} />
              <span className="ds-quiz-mark" data-many={many || undefined} aria-hidden="true">{state === 'right' || state === 'missed' || (many && on && !checked) ? <Check /> : state === 'wrong' ? <X /> : null}</span>
              <span className="ds-quiz-words"><span>{o.label}</span>{state && <span className="ds-quiz-note">{state === 'wrong' ? (o.why ?? text.wrong) : text.rightOne}</span>}</span>
            </label>
          )
        })}
      </div>
      <div className="ds-quiz-end" role="status">{checked && <><p data-ok={ok || undefined}>{ok ? text.right : text.wrong}</p>{q.text && <div>{q.text}</div>}</>}</div>
      <div>{checked ? <Button variant="primary" onClick={() => { go(at + 1); if (last) onEnd?.(right) }}>{last ? text.seeScore : text.next}</Button> : <Button variant="primary" disabled={!picked.length} onClick={check}>{text.check}</Button>}</div>
    </section>
  )
}
