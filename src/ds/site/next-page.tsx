import { ArrowRight } from 'lucide-react'
import { AppLink } from '../lib/text'

/**
 * The way on, at the end of a page people read to the end.
 * @use Last thing in a project or an article: the next one. The last page leads to the first one, or to the contact page.
 * @avoid A list of related pages: use List. Pages with a number: use Pagination. The next lesson: LessonPage does it.
 * @example
 * <NextPage label="Next project" title="Ridge" text="Plans a walk of several days around water." href="/work/ridge" />
 */
export function NextPage({ label, title, text, href }: {
  /** What it is: "Next project", "Read next". */
  label: string
  title: string
  text?: string
  href: string
}) {
  return (
    <nav aria-label={label} className="ds-next">
      <AppLink href={href} className="ds-next-link">
        <span className="ds-next-words"><span className="ds-title-2">{title}</span>{text && <span className="ds-next-text">{text}</span>}</span>
        <span className="ds-next-label">{label}<ArrowRight aria-hidden="true" /></span>
      </AppLink>
    </nav>
  )
}
