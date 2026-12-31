'use client'
import { ArrowLeft, ArrowRight, List } from 'lucide-react'
import { Children, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Drawer } from '../components/overlays/drawer'
import { AppLink, useText } from '../lib/text'

/**
 * A lesson: the course on the left, the text in the middle, the practice on the right.
 * Below 1100 pixels the course opens from a button, and below 820 the practice comes after the text, before the next lesson.
 * The parts of the text all have the same width. A practice taller than the window scrolls by itself.
 * While it loads: keep `course` and `outline`, "Lesson" as the title, and `<Skeleton lines={8} />` in place of the text.
 * @use A course read on a screen. Put it in an AppShell with `width="full"`. Formulas and code in the text need the modules `text`, `math` and `code`.
 * @avoid An article without a course: use PageHeader and RichText with `reading`.
 * @example
 * <LessonPage title="How much to bet" course="Probability" courseHref="/probability" place="lesson 3 of 5"
 *   outline={<CourseOutline label="Probability" current="kelly" chapters={[{ lessons: [{ id: 'ruin', title: 'Variance and ruin', href: '/ruin', done: true }, { id: 'kelly', title: 'How much to bet', href: '/kelly' }] }]} />}
 *   previous={{ title: 'Variance and ruin', href: '/ruin' }} next={{ title: 'Fractional Kelly', href: '/part' }}>
 *   <RichText reading>{`You have an edge. The question is what share of your capital to put behind it.
 *
 * $$f^* = p - \\frac{1-p}{b}$$
 *
 * Bet too little and the edge is wasted. Bet too much and a losing streak ruins you.`}</RichText>
 *   <Callout kind="key">Stake the edge, not the hope.</Callout>
 * </LessonPage>
 */
export function LessonPage({ title, course, courseHref, place, outline, children, practice, note, previous, next }: {
  title: ReactNode
  /** Name of the course. */
  course: string
  /** The page of the course. Its name becomes a link. */
  courseHref?: string
  /** Such as "lesson 3 of 5". */
  place?: ReactNode
  /** A CourseOutline. */
  outline?: ReactNode
  /** RichText, charts, Callout, Quiz. */
  children: ReactNode
  /** An Exercise. It stays in view while the text scrolls. Its address is `#practice`. With notes too: `Tabs keep`, "Practice" then "Notes". */
  practice?: ReactNode
  /** Under the practice, such as a remark of the agent. */
  note?: ReactNode
  previous?: { title: string; href: string }
  /** Leave it out while the next lesson is locked: the outline says when it opens. */
  next?: { title: string; href: string }
}) {
  const text = useText()
  return (
    <div className="ds-lesson-box">
      <div className="ds-lesson" data-outline={outline ? '' : undefined} data-practice={practice ? '' : undefined}>
        {outline && <aside className="ds-lesson-side">{outline}</aside>}
        <article className="ds-lesson-text">
          <header>
            <div className="ds-lesson-where">{outline && <span className="ds-lesson-open"><Drawer side="left" width={340} title={course} trigger={<Button size="sm" icon={<List />}>{text.lessons}</Button>}>{outline}</Drawer></span>}<p>{courseHref ? <AppLink href={courseHref}>{course}</AppLink> : course}{place && <>, <span>{place}</span></>}</p></div>
            <h1 className="ds-title-1">{title}</h1>
          </header>
          {Children.toArray(children)}
        </article>
        {practice && <div className="ds-lesson-practice" id="practice"><div>{practice}{note && <div className="ds-lesson-note">{note}</div>}</div></div>}
        {(previous || next) && (
          <nav className="ds-lesson-turn" aria-label={text.lessons}>
            {previous && <AppLink href={previous.href} rel="prev"><small><ArrowLeft aria-hidden="true" />{text.previous}</small><span>{previous.title}</span></AppLink>}
            {next && <AppLink href={next.href} rel="next"><small>{text.next}<ArrowRight aria-hidden="true" /></small><span>{next.title}</span></AppLink>}
          </nav>
        )}
      </div>
    </div>
  )
}
