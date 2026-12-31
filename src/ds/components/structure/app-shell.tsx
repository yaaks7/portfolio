'use client'
import { Ellipsis } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useText } from '../../lib/text'
import { keepFocus } from '../../lib/keep-focus'
import { toMain } from '../../lib/to-main'
import { BottomBar, SideBar, TopBar, isCurrent, type NavItem } from '../navigation/bars'
import { List, ListItem } from '../data/list'
import { Drawer } from '../overlays/drawer'

/**
 * The page around the page: navigation, content, and the bar at the bottom of a phone.
 * @use Once, around every page of an app.
 * @avoid A landing page, an article, a sign in page: use SiteShell.
 * @example
 * <AppShell brand="Lumen" current="/" items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo /> }]}>
 *   <PageHeader title="Today" />
 * </AppShell>
 * @example
 * <AppShell brand="Lumen" current="/" phoneBar={false} dock={<Composer onSend={() => {}} placeholder="Ask about your day" />} items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo /> }]}>
 *   <h1 className="ds-title-2">You slept 7 h 48</h1>
 * </AppShell>
 */
export function AppShell({ brand, home, items, current, nav = 'top', actions, account, width = 'page', fill, dock, phoneBar = true, children }: {
  brand: ReactNode
  /** Where the name leads. "/" without it. */
  home?: string
  /** Every main page. Empty for an app of one page: no bar shows at the bottom of a phone. On a phone up to five go in the bottom bar. From six, the first four and "More". Give each one an icon. */
  items: NavItem[]
  /** Path of the page on screen. */
  current: string
  /** top: up to six pages. side: more pages, or groups. */
  nav?: 'top' | 'side'
  /** Search, notifications. */
  actions?: ReactNode
  /** An AccountMenu. Set `compact` on it with nav="top". */
  account?: ReactNode
  /** page: up to 1440 pixels. reading: one column of text. full: the whole window, for boards and editors. */
  width?: 'page' | 'reading' | 'full'
  /** The page has the height of the window and its last block takes the room left. For a conversation, a board, a ListDetail. That block scrolls, not the page. */
  fill?: boolean
  /** Nothing shows when it is empty. Stays at the bottom of the screen, above the bar of the phone: a Composer, or the one button of a phone screen. It shows at every width: for a button that belongs in the page on a computer, write `dock={useMedia(NARROW) && button}`. */
  dock?: ReactNode
  /** false: no bar at the top on a phone. For a screen that starts with its subject. */
  phoneBar?: boolean
  children: ReactNode
}) {
  const text = useText(), [more, setMore] = useState(false)
  const short = items.length > 5 ? items.slice(0, 4) : items, rest = items.slice(short.length), on = isCurrent(items, current)
  return (
    <div className="ds-shell" data-nav={nav} data-fill={fill || undefined} data-phonebar={phoneBar ? undefined : 'no'}>
      <a href="#ds-main" className="ds-skip" onClick={toMain}>{text.skip}</a>
      {nav === 'side' && <div className="ds-shell-side"><SideBar brand={brand} home={home} items={items} current={current} top={actions} foot={account} /></div>}
      <div className="ds-shell-top"><TopBar brand={brand} home={home} items={nav === 'top' ? items : []} current={current} actions={(actions || account) && <>{actions}{account}</>} /></div>
      <main ref={keepFocus} id="ds-main" tabIndex={-1} className="ds-shell-main" data-width={width}>{children}</main>
      <div className="ds-shell-foot">
        {dock && <section aria-label={text.action} className="ds-shell-dock"><div>{dock}</div></section>}
        {items.length > 0 && <div className="ds-shell-bottom">
          <BottomBar items={short} current={current} more={rest.length > 0 && <button type="button" className="ds-bottombar-item" aria-current={rest.some(on) ? 'page' : undefined} onClick={() => setMore(true)}><span className="ds-bottombar-icon" aria-hidden="true"><Ellipsis /></span><span>{text.more}</span></button>} />
        </div>}
      </div>
      {rest.length > 0 && <Drawer open={more} onOpenChange={setMore} title={text.menu} side="bottom"><List label={text.menu}>{rest.map((i) => <ListItem key={i.href} href={i.href} icon={i.icon} title={i.label} onClick={() => setMore(false)} />)}</List></Drawer>}
    </div>
  )
}
