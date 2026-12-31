'use client'
import { Menu } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { AppLink, useLocale, useText } from '../../lib/text'
import { keepFocus } from '../../lib/keep-focus'
import { toMain } from '../../lib/to-main'
import { IconButton } from '../actions/icon-button'
import { List, ListItem } from '../data/list'
import { TopBar, type NavItem } from '../navigation/bars'
import { Link } from '../navigation/link'
import { Drawer } from '../overlays/drawer'

/**
 * The page around a page that is not inside an app: the bar at the top, the content, the foot.
 * @use A landing page, an article, a sign in page, a public page. On a phone the links go behind a menu button.
 * @avoid A page people come back to every day to do something: use AppShell.
 * @example
 * <SiteShell brand="Tideline" current="/" items={[{ href: '/harbours', label: 'Harbours' }, { href: '/price', label: 'Price' }]} actions={<ButtonLink href="/start" size="sm">Sign in</ButtonLink>} links={[{ href: '/help', label: 'Help' }, { href: '/privacy', label: 'Privacy' }]} note="Made for small boats.">
 *   <h2 className="ds-title-2">Know the water</h2>
 * </SiteShell>
 * @example
 * <SiteShell brand="Noor Haddad" current="/work" items={[{ href: '/work', label: 'Work' }, { href: '/contact', label: 'Contact' }]} languages={[{ lang: 'en', label: 'English', href: '/work' }, { lang: 'fr', label: 'Français', href: '/fr/work' }]}>
 *   <h2 className="ds-title-2">Work</h2>
 * </SiteShell>
 */
export function SiteShell({ brand, home = '/', items = [], current = '', actions, languages = [], columns = [], links = [], note, width = 'page', children }: {
  /** Name of the product, or its logo. */
  brand: ReactNode
  home?: string
  /** Two to five links at the top. */
  items?: Pick<NavItem, 'href' | 'label'>[]
  /** Path of the page on screen. */
  current?: string
  /** On the right: one button, two at most. They stay visible on a phone. */
  actions?: ReactNode
  /** The same page in each language of the site, the one on screen too. The name of a language is written in that language. The `lang` or the `locale` of DesignSystem says which one is on screen. */
  languages?: { lang: string; label: string; href: string }[]
  /** At the foot of the page, for a site with more pages than the bar can hold: two to four groups of links. */
  columns?: { title: string; links: { href: string; label: string }[] }[]
  /** The last line of the page: help, terms, privacy. */
  links?: { href: string; label: string; /** Another site. */ external?: boolean }[]
  /** One sentence at the foot of the page. */
  note?: ReactNode
  /** page: up to 1440 pixels. reading: one column of text. form: a narrow column, in the middle of the height. */
  width?: 'page' | 'reading' | 'form'
  children: ReactNode
}) {
  const text = useText(), here = useLocale().slice(0, 2), [open, setOpen] = useState(false), others = languages.filter((l) => l.lang.slice(0, 2) !== here)
  const spoken = (l: (typeof others)[number]) => ({ href: l.href, lang: l.lang, hrefLang: l.lang })
  return (
    <div className="ds-site">
      <a href="#ds-main" className="ds-skip" onClick={toMain}>{text.skip}</a>
      <TopBar brand={brand} home={home} items={items} current={current} actions={(actions || items.length > 0 || others.length === 1) && <>
        {others.length === 1 && <span className="ds-site-lang" data-always={items.length === 0 || undefined}><AppLink {...spoken(others[0])} className="ds-topbar-item">{others[0].label}</AppLink></span>}
        {actions}
        {items.length > 0 && <span className="ds-site-menu"><IconButton variant="quiet" label={text.menu} icon={<Menu />} onClick={() => setOpen(true)} /></span>}
      </>} />
      <main ref={keepFocus} id="ds-main" tabIndex={-1} className="ds-site-main" data-width={width}>{children}</main>
      {(links.length > 0 || columns.length > 0 || others.length > 0 || note) && (
        <footer className="ds-site-foot">
          {columns.length > 0 && <div className="ds-site-columns">{columns.map((c) => <nav key={c.title} aria-label={c.title}><h2>{c.title}</h2><ul className="ds-list-reset">{c.links.map((l) => <li key={l.href}><AppLink href={l.href} className="ds-link" data-quiet="">{l.label}</AppLink></li>)}</ul></nav>)}</div>}
          {note && <p>{note}</p>}
          {(links.length > 0 || others.length > 0) && <ul className="ds-list-reset">{links.map((l) => <li key={l.href}><Link href={l.href} quiet external={l.external}>{l.label}</Link></li>)}{others.map((l) => <li key={l.lang}><AppLink {...spoken(l)} className="ds-link" data-quiet="">{l.label}</AppLink></li>)}</ul>}
        </footer>
      )}
      {items.length > 0 && <Drawer open={open} onOpenChange={setOpen} title={text.menu} side="bottom"><List label={text.menu}>{items.map((i) => <ListItem key={i.href} href={i.href} title={i.label} current={i.href === current} onClick={() => setOpen(false)} />)}{others.map((l) => <ListItem key={l.lang} href={l.href} title={<span lang={l.lang}>{l.label}</span>} onClick={() => setOpen(false)} />)}</List></Drawer>}
    </div>
  )
}
