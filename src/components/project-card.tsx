import type { ReactNode } from 'react'
import { Link } from '@/ds'
import { project, projectHref, type ProjectId } from '@/site'

/** A project on a phone: its chart, whole, in one box, then its name. The whole card leads to its page. */
export function ProjectCard({ id, label, bare, children }: {
  id: ProjectId
  /** What the picture shows, for those who cannot see it. */
  label: string
  /** For a capture, which goes to the edges of the box. */
  bare?: boolean
  children: ReactNode
}) {
  const { title, text } = project(id)
  return (
    <li className="relative" data-card>
      <figure className={`m-0 border border-line ${bare ? '' : 'p-4'}`}>
        <div inert className="[&_.ds-btn]:hidden">{children}</div>
        <figcaption className="ds-sr">{label}</figcaption>
      </figure>
      <div className="mt-4 grid gap-2">
        <h2 className="ds-title-3"><Link href={projectHref(id)} className="text-inherit no-underline after:absolute after:inset-0">{title}</Link></h2>
        <p>{text}</p>
      </div>
    </li>
  )
}
