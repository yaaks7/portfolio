import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx'

/**
 * The outer frame of a screen, cut in cells by thin lines. It carries the ornament of the style.
 * @use A screen that shows several things at once: a dashboard, a place of work. One per screen.
 * @avoid Lists and settings: use Section. Forms: a plain page is calmer. A lesson: use LessonPage.
 * @example
 * <Frame>
 *   <Row cols="2fr 1fr"><Cell><Stat label="Read this month" value="412 pages" /></Cell><Cell><Stat label="Streak" value="18 days" /></Cell></Row>
 * </Frame>
 */
export function Frame({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cx('ds-frame', className)}><div className="ds-frame-in">{children}</div></div>
}

/**
 * A line of cells inside a Frame.
 * @use Directly inside Frame. One Row per line.
 * @avoid Outside a Frame: use CardGrid or FieldGroup.
 */
export function Row({ cols = '1fr', phone = 1, className, children }: {
  /** Grid syntax, such as "2fr 1fr". */
  cols?: string
  /** Columns on a phone. 2 for a row of figures. */
  phone?: 1 | 2
  className?: string
  children: ReactNode
}) {
  return <div className={cx('ds-row', className)} data-phone={phone} style={{ '--ds-cols': cols } as CSSProperties}>{children}</div>
}

/**
 * One region of a Frame. Cells touch each other and share a line.
 * @use Directly inside Row, or alone in a Frame when it takes the full width.
 * @avoid Adding a gap, a shadow or a Card around or inside it.
 */
export function Cell({ tone = 'plain', pad = true, foot, as: Tag = 'section', className, children, ...rest }: HTMLAttributes<HTMLElement> & {
  /** strong: the row of key figures. alert: the one thing that needs the user, the style draws it. Leave the title in the color of the text. */
  tone?: 'plain' | 'strong' | 'alert'
  /** false: a signature chart that touches the edges of its cell. */
  pad?: boolean
  /** Controls under a chart that touches the edges, such as the choice of a period. They line up with its title. */
  foot?: ReactNode
  as?: 'section' | 'div' | 'aside' | 'header' | 'main' | 'nav'
}) {
  return <Tag {...rest} className={cx('ds-cell', tone === 'strong' && 'ds-invert', className)} data-tone={tone} data-pad={pad || undefined}>{children}{foot && <div className="ds-cell-foot">{foot}</div>}</Tag>
}
