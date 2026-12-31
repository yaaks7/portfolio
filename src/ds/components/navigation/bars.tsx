'use client'
import type { ReactNode } from 'react'
import { AppLink, useText } from '../../lib/text'

export type NavItem = {
  href: string
  label: string
  /** A lucide icon element. Needed in BottomBar and in SideBar. */
  icon?: ReactNode
  /** A small count, such as unread messages. */
  count?: number
  /** Puts a title above this item and the ones after it. SideBar only. */
  group?: string
}
type Bar = {
  /** The same list works in the three bars. */
  items: NavItem[]
  /** Path of the page on screen. The item with the longest matching start is marked. */
  current: string
}
/** "/" only matches itself, "/courses" also matches "/courses/12". A home such as "/fr" only matches itself too. */
export const isCurrent = (items: NavItem[], current: string, home = '/') => {
  const hit = items.filter((i) => i.href === current || (i.href !== '/' && i.href !== home && current.startsWith(`${i.href}/`))).sort((a, b) => b.href.length - a.href.length)[0]
  return (i: NavItem) => i === hit
}
const Count = ({ n }: { n?: number }) => (n ? <span className="ds-count">{n > 99 ? '99+' : n}</span> : null)

/**
 * Navigation across the top.
 * @use Two to six main pages, on a desktop. AppShell places it for you.
 * @avoid More than six pages, or pages in groups: use SideBar. Parts of one page: use Tabs.
 * @example
 * <TopBar brand="Lumen" current="/courses" items={[{ href: '/', label: 'Today' }, { href: '/courses', label: 'Courses' }, { href: '/notes', label: 'Notes', count: 3 }]} actions={<IconButton label="Search" icon={<Search />} />} />
 */
export function TopBar({ brand, home = '/', items = [], current, actions }: Partial<Bar> & Pick<Bar, 'current'> & {
  /** Name of the product, or its logo. */
  brand: ReactNode
  home?: string
  /** On the right: search, account. At most three things. */
  actions?: ReactNode
}) {
  const text = useText(), on = isCurrent(items, current, home)
  return (
    <header className="ds-topbar">
      <AppLink href={home} className="ds-brand">{brand}</AppLink>
      {items.length > 0 && <nav aria-label={text.menu} className="ds-topbar-nav">{items.map((i) => <AppLink key={i.href} href={i.href} className="ds-topbar-item" aria-current={on(i) ? 'page' : undefined}>{i.label}<Count n={i.count} /></AppLink>)}</nav>}
      {actions && <div className="ds-topbar-end">{actions}</div>}
    </header>
  )
}

/**
 * Navigation down the side.
 * @use More than six pages, or pages in groups. AppShell places it for you.
 * @avoid A site people read: use TopBar. A list of things to open next to their detail: use List.
 * @example
 * <SideBar brand="Lumen" current="/tasks" items={[
 *   { href: '/', label: 'Today', icon: <Sun /> },
 *   { href: '/tasks', label: 'Tasks', icon: <ListTodo />, count: 4 },
 *   { href: '/health', label: 'Health', icon: <HeartPulse />, group: 'Life' },
 *   { href: '/money', label: 'Money', icon: <Wallet /> },
 * ]} />
 */
export function SideBar({ brand, home = '/', items, current, top, foot }: Bar & {
  brand?: ReactNode
  home?: string
  /** Under the name: a search field, a button. */
  top?: ReactNode
  /** At the bottom: the account. */
  foot?: ReactNode
}) {
  const text = useText(), on = isCurrent(items, current)
  return (
    <nav aria-label={text.menu} className="ds-sidebar">
      {brand && <AppLink href={home} className="ds-brand">{brand}</AppLink>}
      {top && <div className="ds-sidebar-top">{top}</div>}
      <div className="ds-sidebar-nav">
        {items.map((i) => (
          <div key={i.href}>
            {i.group && <p className="ds-sidebar-group">{i.group}</p>}
            <AppLink href={i.href} className="ds-sidebar-item" aria-current={on(i) ? 'page' : undefined}>{i.icon && <span aria-hidden="true">{i.icon}</span>}<span className="ds-truncate">{i.label}</span><Count n={i.count} /></AppLink>
          </div>
        ))}
      </div>
      {foot && <div className="ds-sidebar-foot">{foot}</div>}
    </nav>
  )
}

/**
 * Navigation at the bottom of a phone.
 * @use Two to five main pages. AppShell shows it on phones for you.
 * @avoid Actions. A desktop.
 * @example
 * <BottomBar current="/" items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo />, count: 4 }, { href: '/you', label: 'You', icon: <UserRound /> }]} />
 */
export function BottomBar({ items, current, more }: Bar & {
  /** One more slot at the end, for a menu button. AppShell fills it when there are too many pages. */
  more?: ReactNode
}) {
  const text = useText(), on = isCurrent(items, current)
  return (
    <nav className="ds-bottombar" aria-label={text.menu}>
      {items.map((i) => <AppLink key={i.href} href={i.href} className="ds-bottombar-item" aria-current={on(i) ? 'page' : undefined}><span className="ds-bottombar-icon" aria-hidden="true">{i.icon}</span><span className="ds-truncate">{i.label}</span><Count n={i.count} /></AppLink>)}
      {more}
    </nav>
  )
}
