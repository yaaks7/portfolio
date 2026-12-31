'use client'
import { ChevronRight } from 'lucide-react'
import { useId, type ReactNode, type Ref } from 'react'
import { AppLink, useText } from '../../lib/text'

/**
 * Things one under the other, each on its own line.
 * @use Courses, messages, orders, search results: things with a title and few details.
 * @avoid Several values to compare or sort: use DataTable. Things people recognize by their picture: use CardGrid. The lessons of a course: use CourseOutline.
 * @example
 * <List label="Lessons">
 *   <ListItem title="The edge" text="12 minutes" aside="Done" href="/lessons/edge" />
 *   <ListItem title="The Kelly stake" text="18 minutes" aside={<Badge tone="accent">Now</Badge>} href="/lessons/kelly" current />
 *   <ListItem title="Ruin" text="Opens after the Kelly stake" disabled />
 * </List>
 * @example
 * <List label="Week 9" title="Week 9" note="22 km">
 *   <ListItem title="Easy run" text="Tuesday" aside="10 km" />
 *   <ListItem title="Intervals" text="Wednesday" aside="12 km" />
 * </List>
 */
export function List({ label, title, note, loading, children }: {
  /** Read by screen readers. */
  label: string
  /** Shown above, as an `h2`. For a long list cut in groups: one List per day, per week, per letter, in a plain `div`. The space between them comes by itself. */
  title?: string
  /** At the right of the title: a total, a count. */
  note?: ReactNode
  /** Number of lines to wait for. Shows them empty, in place of the children. */
  loading?: number
  /** ListItem elements. */ children?: ReactNode
}) {
  const text = useText(), list = <ul className="ds-list ds-list-reset" aria-label={label} aria-busy={!!loading || undefined}>{loading ? Array.from({ length: loading }, (_, i) => <li key={i} className="ds-item"><div className="ds-item-words ds-item-wait"><span className="ds-skeleton" style={{ width: `${[52, 38, 60, 44][i % 4]}%` }} /><span className="ds-skeleton" style={{ width: `${[28, 34, 22, 30][i % 4]}%` }} />{i === 0 && <span className="ds-sr">{text.loading}</span>}</div></li>) : children}</ul>
  return title ? <div className="ds-list-group"><div className="ds-list-top"><h2 className="ds-title-4">{title}</h2>{note !== undefined && <span className="ds-small">{note}</span>}</div>{list}</div> : list
}

/**
 * One line of a List.
 * @use Only inside List.
 * @avoid A row of figures: use DataTable.
 */
export function ListItem({ title, text, icon, lead, aside, action, href, onClick, current, disabled, arrow, ref }: {
  ref?: Ref<HTMLLIElement>
  title: ReactNode
  /** One or two facts: "Low Water, 44 min". A third one goes in `aside`. On a phone, when the line also has a picture and a button, `aside` has no room: put the date first here, "Today, Low Water, 44 min", with `useMedia(PHONE)`. */
  text?: ReactNode
  /** A lucide icon element. */
  icon?: ReactNode
  /** Instead of the icon: an Avatar, a Checkbox, or a `Picture` with `ratio="1 / 1"`, which takes 48 pixels here. */
  lead?: ReactNode
  /** On the right: a value, a date, a Badge. */
  aside?: ReactNode
  /** A small button or a Menu at the end. It stays separate from the line itself. */
  action?: ReactNode
  /** The whole line opens a page. */
  href?: string
  /** The whole line does something. */
  onClick?: () => void
  /** The one that is open. */
  current?: boolean
  disabled?: boolean
  /** Shows an arrow. For a line that opens another level, on a phone above all, and in a list where only some lines open. It comes after `aside`. */
  arrow?: boolean
}) {
  const id = useId(), more = text || aside !== undefined ? [text && `${id}-text`, aside !== undefined && `${id}-aside`].filter(Boolean).join(' ') : undefined
  const name = href && !disabled
    ? <AppLink href={href} onClick={onClick} className="ds-item-press" aria-current={current || undefined} aria-describedby={more}>{title}</AppLink>
    : onClick ? <button type="button" onClick={onClick} disabled={disabled} className="ds-item-press" aria-current={current || undefined} aria-describedby={more}>{title}</button> : title
  return (
    <li ref={ref} className="ds-item" data-current={current || undefined} data-disabled={disabled || undefined} data-press={(!disabled && (href || onClick)) ? '' : undefined}>
      {icon && <span className="ds-item-icon" aria-hidden="true">{icon}</span>}{lead}
      <div className="ds-item-words"><span className="ds-item-title">{name}</span>{text && <span className="ds-item-text" id={more && `${id}-text`}>{text}</span>}</div>
      {aside !== undefined && <span className="ds-item-aside" id={more && `${id}-aside`}>{aside}</span>}
      {arrow && <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" className="ds-item-arrow" />}
      {action && <span className="ds-item-action">{action}</span>}
    </li>
  )
}
