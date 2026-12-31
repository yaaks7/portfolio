'use client'
import { TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Day } from '../lib/dates'
import { AppLink, useText } from '../lib/text'
import { useFormat } from '../lib/use-format'
import { releaseId } from './release-id'

/** What stands between back quotes is shown as code. */
const words = (s: ReactNode) => (typeof s === 'string' ? s.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part)) : s)

/**
 * One version of a tool or an app: its number, its day, what it changes for the people who use it.
 * @use A page of release notes, the latest first, one under the other. Each one has its address: `/releases#v2-1-0`.
 * @avoid What someone did in an app: use Timeline. An article about a new version: write it in the blog, and link it from here.
 * @example
 * <Release version="2.0.0" date="2026-06-03" text="Two files become one."
 *   breaking={[{ title: 'Node 20 is no longer enough', text: 'Install Node 22 or later before you update.' }]}
 *   added={['`tamis join` adds the columns of one file to another.']} fixed={['An empty line at the end is no longer a row.']} />
 */
export function Release({ version, date, text: about, breaking = [], added = [], changed = [], fixed = [], removed = [], level = 2, children }: {
  /** "2.1.0". For an app without numbers, the name of the month: "October". */
  version: string
  /** Leave it out when nobody knows it: an old version, "Before 1.2". */
  date?: Day
  /** One sentence: what people can do now. Leave it out for a version that only repairs. */
  text?: ReactNode
  /** What stops working, right under the sentence, in the color of alert. `text` says what to do about it. */
  breaking?: { title: ReactNode; text: ReactNode }[]
  /** One sentence for each. What stands between back quotes is shown as code. */
  added?: ReactNode[]
  changed?: ReactNode[]
  fixed?: ReactNode[]
  removed?: ReactNode[]
  level?: 2 | 3
  /** A picture or a piece of code, when it says more than the sentence. */
  children?: ReactNode
}) {
  const t = useText(), { day } = useFormat(), id = releaseId(version), Title = `h${level}` as const, Part = `h${level + 1}` as 'h3' | 'h4'
  const parts = ([[t.parts.added, added], [t.parts.changed, changed], [t.parts.fixed, fixed], [t.parts.removed, removed]] as const).filter(([, list]) => list.length)
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="ds-release">
      <header className="ds-release-top"><Title id={`${id}-title`} className="ds-title-2"><AppLink href={`#${id}`}>{version}</AppLink></Title>{date && <time dateTime={date}>{day(date, { day: 'numeric', month: 'long', year: 'numeric' })}</time>}</header>
      <div className="ds-release-body">
        {about && <p className="ds-reading">{words(about)}</p>}
        {breaking.length > 0 && (
          <section className="ds-alert ds-release-break" data-tone="alert">
            <TriangleAlert size={20} strokeWidth={1.75} aria-hidden="true" />
            <div className="ds-alert-words"><Part>{t.toDo}</Part>{breaking.map((b, i) => <div key={i}><p>{words(b.title)}</p><p>{words(b.text)}</p></div>)}</div>
          </section>
        )}
        {children}
        {parts.map(([name, list]) => <section key={name} className="ds-release-part"><Part>{name}</Part><ul role="list">{list.map((l, i) => <li key={i}>{words(l)}</li>)}</ul></section>)}
      </div>
    </article>
  )
}
