'use client'
import type { ReactNode } from 'react'
import { Avatar } from '../components/data/avatar'
import { AppLink } from '../lib/text'

/**
 * Who someone is: picture, name, a few words, figures, and what can be done.
 * @use At the top of the page of a person, a seller, a group.
 * @avoid The account of the user in a menu: use AccountMenu. A person inside a text or a list: use Avatar.
 * @example
 * <ProfileHeader name="Robin Hale" handle="@robin" cover="/harbour.jpg" about="Old lamps, repaired at home. Sends on Mondays." badge={<Stars value={4.8} count={126} />}
 *   facts={[{ label: 'Sales', value: '212' }, { label: 'Followers', value: '1,904', href: '/robin/followers' }, { label: 'Answers in', value: '1 hour' }]}
 *   actions={<><Button variant="primary">Write to Robin</Button><Button>Follow</Button></>} />
 */
export function ProfileHeader({ name, src, handle, about, cover, badge, facts = [], actions }: {
  name: string
  /** Picture of the person. */
  src?: string
  /** The short name, the city, the job. */
  handle?: ReactNode
  about?: ReactNode
  /** Wide picture above. It only decorates. */
  cover?: string
  /** Under the name: Stars, a Badge. */
  badge?: ReactNode
  /** Two to four. */
  facts?: { label: string; value: ReactNode; href?: string }[]
  /** One primary button, one or two others. */
  actions?: ReactNode
}) {
  return (
    <header className="ds-profile" data-cover={cover ? '' : undefined}>
      {cover && <img className="ds-profile-cover" src={cover} alt="" />}
      <Avatar name={name} src={src} size="lg" decorative className="ds-profile-face" />
      <div className="ds-profile-words"><h1 className="ds-title-2">{name}</h1>{handle && <p className="ds-profile-handle">{handle}</p>}{badge}{about && <p className="ds-profile-about">{about}</p>}</div>
      {actions && <div className="ds-profile-actions">{actions}</div>}
      {facts.length > 0 && <dl className="ds-profile-facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.href ? <AppLink href={f.href}>{f.value}</AppLink> : f.value}</dd></div>)}</dl>}
    </header>
  )
}
