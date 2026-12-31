import type { ReactNode } from 'react'
import { Link } from '@/ds'
import { project, projectHref, type ProjectId } from '@/site'

/** The projects of the home. One column on a phone, then two, where a `wide` card takes both. */
export const ProjectGrid = ({ children }: { children: ReactNode }) => <ul className="ds-list-reset mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-6 md:grid-cols-2">{children}</ul>

/** A project: its name, what it found, then its chart, whole, in one box. The boxes of a row start at the same height. The whole card leads to its page. */
export function ProjectCard({ id, label, wide, bare, children }: {
  id: ProjectId
  /** What the picture shows, for those who cannot see it. */
  label: string
  wide?: boolean
  /** For a capture, which goes to the edges of the box. */
  bare?: boolean
  children: ReactNode
}) {
  const { title, text } = project(id)
  return (
    <li className={`relative row-span-2 mb-12 grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-y-4 md:mb-16 ${wide ? 'md:col-span-2' : ''}`} data-card={id}>
      <div className="grid max-w-measure content-start gap-2">
        <h2 className="ds-title-3"><Link href={projectHref(id)} className="text-inherit no-underline after:absolute after:inset-0">{title}</Link></h2>
        <p>{text}</p>
      </div>
      <figure className={`m-0 border border-line ${bare ? '' : 'p-4 md:p-6'}`}>
        <div inert className="[&_.ds-btn]:hidden">{children}</div>
        <figcaption className="ds-sr">{label}</figcaption>
      </figure>
    </li>
  )
}
