'use client'
import { Check, Lock } from 'lucide-react'
import { Progress } from '../components/feedback/progress'
import { AppLink, useText } from '../lib/text'

export type Lesson = {
  id: string
  title: string
  href?: string
  done?: boolean
  /** Opens later. A text says when, or after what: "Opens Friday". Its page says the same in a Placeholder. */
  locked?: boolean | string
  /** Such as "12 min". In the side of a lesson, only the lessons that are left show it. */
  length?: string
}
export type Chapter = { title?: string; lessons: Lesson[] }

/**
 * The lessons of a course, with what is done and where the person is.
 * @use The page of a course, and the side of a lesson.
 * @avoid The titles inside one lesson: use PageToc. Steps of a form: use Steps.
 * @example
 * <CourseOutline label="Probability" current="kelly" progress chapters={[
 *   { title: 'Before you bet', lessons: [{ id: 'ev', title: 'Expected value', href: '/ev', done: true, length: '9 min' }, { id: 'ruin', title: 'Variance and ruin', href: '/ruin', done: true, length: '14 min' }] },
 *   { title: 'The stake', lessons: [{ id: 'kelly', title: 'How much to bet', href: '/kelly', length: '12 min' }, { id: 'part', title: 'Fractional Kelly', href: '/part', length: '8 min' }, { id: 'many', title: 'Correlated bets', locked: true }] },
 * ]} />
 */
export function CourseOutline({ label, chapters, current, progress }: {
  /** Name of the course. */
  label: string
  /** One without a title when the course has no chapters. */
  chapters: Chapter[]
  /** Id of the lesson that is open, or, on the page of the course, of the next one to read. */
  current?: string
  /** Shows how much of the course is done, above the list. */
  progress?: boolean
}) {
  const text = useText(), all = chapters.flatMap((c) => c.lessons), done = all.filter((l) => l.done).length
  return (
    <nav className="ds-outline" aria-label={label}>
      {progress && <Progress label={label} value={all.length ? done / all.length : 0} detail={`${done} ${text.of} ${all.length}`} />}
      {chapters.map((c, i) => (
        <div key={i} className="ds-outline-part">
          {c.title && <p>{c.title}</p>}
          <ol className="ds-list-reset">
            {c.lessons.map((l) => {
              const now = l.id === current, when = typeof l.locked === 'string' ? l.locked : undefined, state = [now && text.now, l.done && text.done, when ?? (l.locked && text.locked)].filter(Boolean).join(', ')
              const inside = <><span className="ds-outline-title">{l.title}{when && <span className="ds-outline-when" aria-hidden="true">{when}</span>}</span><span className="ds-outline-side">{(when ?? l.length) && <span className="ds-outline-length" aria-hidden={when ? true : undefined}>{when ?? l.length}</span>}{now && <span aria-hidden="true">{text.now}</span>}{l.done ? <Check aria-hidden="true" /> : l.locked ? <Lock aria-hidden="true" /> : null}{state && <span className="ds-sr">, {state}</span>}</span></>
              return <li key={l.id} data-current={now || undefined} data-done={l.done || undefined} data-locked={l.locked || undefined}>{l.href && !l.locked ? <AppLink href={l.href} aria-current={now || undefined}>{inside}</AppLink> : <span aria-current={now || undefined}>{inside}</span>}</li>
            })}
          </ol>
        </div>
      ))}
    </nav>
  )
}
