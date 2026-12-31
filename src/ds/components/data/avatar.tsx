'use client'
import { Avatar as Base } from '@base-ui/react/avatar'
import { cx } from '../../lib/cx'

const initials = (name: string) => { const w = name.trim().split(/\s+/); return ((w[0]?.[0] ?? '') + (w.length > 1 ? w.at(-1)![0] : '')).toUpperCase() }

/**
 * The picture of a person, or their initials.
 * @use People and teams.
 * @avoid The agent: use AgentFace. A product or a file: use a picture or an icon.
 * @example
 * <Avatar name="Robin Hale" />
 * <Avatar name="Sam Okoro" size="lg" online />
 */
export function Avatar({ name, src, size = 'md', online, decorative, className }: {
  /** Also gives the initials when there is no picture. */
  name: string
  src?: string
  /** sm: 28 pixels, md: 40, lg: 64. */
  size?: 'sm' | 'md' | 'lg'
  /** Shows a dot. */
  online?: boolean
  /** The name is already written next to it, so screen readers skip the picture. */
  decorative?: boolean
  className?: string
}) {
  return (
    <span className={cx('ds-avatar', className)} data-size={size} role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined}>
      <Base.Root className="ds-avatar-in">{src && <Base.Image src={src} alt="" />}<Base.Fallback>{initials(name)}</Base.Fallback></Base.Root>
      {online && <span className="ds-avatar-dot" />}
    </span>
  )
}

/**
 * Several people in little space.
 * @use Who takes part in a task, an event, a file.
 * @avoid When people must be told apart or pressed: use List.
 * @example
 * <AvatarGroup people={[{ name: 'Robin Hale' }, { name: 'Sam Okoro' }, { name: 'Lee Tran' }, { name: 'Noa Weiss' }, { name: 'Ida Berg' }]} />
 */
export function AvatarGroup({ people, max = 4, size = 'sm' }: { people: { name: string; src?: string }[]; /** The rest becomes a number. */ max?: number; size?: 'sm' | 'md' }) {
  const shown = people.length > max ? people.slice(0, max - 1) : people, rest = people.length - shown.length
  return (
    <span className="ds-avatars" role="img" aria-label={people.map((p) => p.name).join(', ')}>
      {shown.map((p) => <Avatar key={p.name} {...p} size={size} decorative />)}
      {rest > 0 && <span className="ds-avatar" data-size={size} aria-hidden="true"><span className="ds-avatar-in">+{rest}</span></span>}
    </span>
  )
}
