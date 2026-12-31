'use client'
import { ChevronsUpDown } from 'lucide-react'
import { Menu, type MenuEntry } from '../actions/menu'
import { Avatar } from '../data/avatar'

/**
 * The person signed in, and what they can do with their account.
 * @use Once per app: at the end of TopBar, or at the foot of SideBar.
 * @avoid Settings of one page: use Menu.
 * @example
 * <AccountMenu name="Robin Hale" detail="robin@example.com" items={[{ label: 'Settings', href: '/settings' }, 'separator', { label: 'Sign out' }]} />
 */
export function AccountMenu({ name, detail, src, items, compact }: {
  name: string
  /** Second line: an email, a plan. */
  detail?: string
  /** Picture of the person. */
  src?: string
  items: MenuEntry[]
  /** Only the picture. For TopBar. */
  compact?: boolean
}) {
  return (
    <Menu align={compact ? 'end' : 'start'} side={compact ? 'bottom' : 'top'} items={compact ? [{ heading: name }, ...items] : items} trigger={
      <button type="button" className="ds-account" data-compact={compact || undefined} aria-label={compact ? name : undefined}>
        <Avatar name={name} src={src} size="sm" decorative />
        {!compact && <><span className="ds-account-words"><span className="ds-truncate">{name}</span>{detail && <small className="ds-truncate">{detail}</small>}</span><ChevronsUpDown size={16} aria-hidden="true" /></>}
      </button>
    } />
  )
}
