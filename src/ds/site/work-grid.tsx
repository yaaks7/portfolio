'use client'
import type { ReactNode } from 'react'
import { Picture } from '../components/data/details'
import { AppLink } from '../lib/text'

/**
 * Projects, large, in the order you want them seen. The first takes the whole width, the next ones go two by two with uneven sizes. One column on a phone.
 * @use Around WorkItem: the projects of a portfolio, the case studies of a studio. Three to seven of them.
 * @avoid Many things of equal weight: use CardGrid. Things with a price: use ProductGrid. Articles: use List.
 * @example
 * <WorkGrid>
 *   <WorkItem href="/work/tideline" title="Tideline" text="Tells small boats when they can leave the harbour." note="2026, design and code" src="/harbour.jpg" alt="Boats at dawn" />
 *   <WorkItem href="/work/ridge" title="Ridge" text="Plans a walk of several days around water." note="2025, code" src="/hills.jpg" alt="Hills in the mist" />
 *   <WorkItem href="/work/pantry" title="Pantry" text="Knows what is left at home." note="2025, design">
 *     <Showcase kind="phone" label="The list of what is left"><div className="p-6"><List label="Left"><ListItem title="Rice" aside="400 g" /><ListItem title="Lentils" aside="1 kg" /><ListItem title="Olive oil" aside="Half" /></List></div></Showcase>
 *   </WorkItem>
 * </WorkGrid>
 */
export function WorkGrid({ children }: {
  /** WorkItem, the best one first. */
  children: ReactNode
}) {
  return <ul className="ds-projects ds-list-reset">{children}</ul>
}

/**
 * One project among others: what it looks like, its name, what it changed.
 * @use Inside WorkGrid.
 * @avoid Alone, or in a CardGrid: use Card.
 */
export function WorkItem({ href, title, text, note, src, alt = '', eager, level = 3, children }: {
  /** Its page, or the real thing. Leave it out for a project that is closed or that has no page, and say so in `note`: "2024, closed since". */
  href?: string
  title: string
  /** What the project does for someone, in one sentence. Not its technology. */
  text: string
  /** The year and your part: "2026, design and code". */
  note?: ReactNode
  /** A photo, for a project that exists in the world. */
  src?: string
  /** What the photo shows. */
  alt?: string
  /** For a photo in the first screen. */
  eager?: boolean
  /** 2 when no title stands between the one of the page and the projects. */
  level?: 2 | 3
  /** A `Showcase`, for a project that lives on a screen. It replaces the photo. */
  children?: ReactNode
}) {
  const Title = `h${level}` as const
  return (
    <li className="ds-project">
      <div className="ds-project-media" data-stage={children ? '' : undefined}>{children ?? <Picture src={src} alt={alt} eager={eager} />}</div>
      <div className="ds-project-words">
        <Title className="ds-title-3">{href ? <AppLink href={href}>{title}</AppLink> : title}</Title>
        <p>{text}</p>
        {note && <p className="ds-project-note">{note}</p>}
      </div>
    </li>
  )
}
