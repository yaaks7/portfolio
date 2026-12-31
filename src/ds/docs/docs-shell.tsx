'use client'
import { ArrowLeft, ArrowRight, ChevronRight, List as ListIcon, TableOfContents } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { isCurrent, TopBar } from '../components/navigation/bars'
import { Link } from '../components/navigation/link'
import { PageToc } from '../components/navigation/trail'
import { Drawer } from '../components/overlays/drawer'
import { keepFocus } from '../lib/keep-focus'
import { AppLink, useText } from '../lib/text'
import { toMain } from '../lib/to-main'
import { useFormat } from '../lib/use-format'

export type DocsGroup = {
  title: string
  /** In the order people read them. */
  pages: { href: string; label: string }[]
}

/** More pages than this, and only the group of the page on screen is open. */
const MANY = 30
function DocsMenu({ groups, current, label, onGo }: { groups: DocsGroup[]; current: string; label: string; onGo?: () => void }) {
  const long = groups.filter((g) => g.title).length > 1 && groups.reduce((n, g) => n + g.pages.length, 0) > MANY
  return (
    <nav className="ds-docs-menu" aria-label={label}>
      {groups.map((g) => {
        const links = <ul className="ds-list-reset">{g.pages.map((p) => <li key={p.href}><AppLink href={p.href} className="ds-sidebar-item" aria-current={p.href === current ? 'page' : undefined} onClick={onGo}>{p.label}</AppLink></li>)}</ul>
        return long && g.title ? <details key={`${g.title} ${g.pages.some((p) => p.href === current)}`} open={g.pages.some((p) => p.href === current)}><summary><ChevronRight aria-hidden="true" />{g.title}</summary>{links}</details> : <div key={g.title}>{g.title && <p className="ds-docs-group">{g.title}</p>}{links}</div>
      })}
    </nav>
  )
}

/**
 * A page of a documentation: the menu on the left, the text in the middle, the titles of the page on the right.
 * Below 1180 pixels the titles open from a button, and below 900 the menu too. The page before and the page after come from the menu.
 * With more than 30 pages, only the group of the page on screen is open.
 * @use The guide or the reference of a tool, from three pages. It is the whole screen: no SiteShell or AppShell around it.
 * @avoid One page to read: use SiteShell, PageHeader and RichText. A course with exercises: use LessonPage.
 * @example
 * <DocsShell brand="Tamis" title="Filter rows" lead="Keep the lines that match, drop the rest." current="/docs/filter"
 *   groups={[{ title: 'Start', pages: [{ href: '/docs', label: 'Install' }, { href: '/docs/filter', label: 'Filter rows' }] }, { title: 'Reference', pages: [{ href: '/docs/options', label: 'Options' }] }]}
 *   titles={[{ id: 'by-date', label: 'By date' }]} updated="2026-09-14">
 *   <RichText reading links>{`Write the condition after the name of the file.
 *
 * ## By date
 *
 * Days are written \`2026-09-14\`.`}</RichText>
 * </DocsShell>
 */
export function DocsShell({ brand, home = '/', items = [], search, actions, groups, current, title, lead, titles = [], children, updated, editHref, links = [], note }: {
  /** Name of the product, or its logo. */
  brand: ReactNode
  home?: string
  /** The other pages of the site, two or three. On a phone they are at the end of the menu. */
  items?: { href: string; label: string }[]
  /** A DocsSearch. From ten pages it is not a choice: people look for a word. */
  search?: ReactNode
  /** One quiet link or button in the bar, such as the code of the project. */
  actions?: ReactNode
  /** The menu: two to six groups. The order of the pages is the order of "Previous" and "Next". */
  groups: DocsGroup[]
  /** Address of the page on screen, as written in `groups`. */
  current: string
  /** The h1. The same words as in the menu, or a little longer. */
  title: string
  /** What people can do after they read the page, in one sentence. */
  lead?: ReactNode
  /** `titlesOf(text)`. Shown from two titles. */
  titles?: { id: string; label: string; level?: 1 | 2 }[]
  /** `<RichText reading links>`, and other components between two texts. While it loads: `<Skeleton lines={8} />`, with the menu and the title there already. */
  children: ReactNode
  /** Day of the last change of this page, such as "2026-09-14". Leave it out rather than give the day of the build. */
  updated?: string
  /** Where people can correct the page. */
  editHref?: string
  /** The last line of the page. */
  links?: { href: string; label: string; external?: boolean }[]
  note?: ReactNode
}) {
  const text = useText(), { day } = useFormat(), [menu, setMenu] = useState(false), [toc, setToc] = useState(false)
  const pages = groups.flatMap((g) => g.pages), others = items.filter((i) => !pages.some((p) => p.href === i.href)), at = pages.findIndex((p) => p.href === current), previous = pages[at - 1], next = at < 0 ? undefined : pages[at + 1], many = titles.length > 1
  const section = items.find(isCurrent(items, current))?.href ?? current // "/docs" stays marked on "/docs/filter", even when it is the home.
  return (
    <div className="ds-site ds-docs">
      <a href="#ds-main" className="ds-skip" onClick={toMain}>{text.skip}</a>
      <div className="ds-docs-top">
        <TopBar brand={brand} home={home} items={items} current={section} actions={(search || actions) && <>{search}{actions}</>} />
        <div className="ds-docs-bar">
          <span className="ds-docs-open"><Drawer side="left" width={320} open={menu} onOpenChange={setMenu} title={text.menu} trigger={<Button size="sm" variant="quiet" icon={<ListIcon />}>{pages[at]?.label ?? text.menu}</Button>}>
            <DocsMenu groups={others.length ? [...groups, { title: '', pages: others }] : groups} current={current} label={text.pages_} onGo={() => setMenu(false)} />
          </Drawer></span>
          {many && <Drawer open={toc} onOpenChange={setToc} title={text.onThisPage} trigger={<Button size="sm" variant="quiet" icon={<TableOfContents />}>{text.onThisPage}</Button>}><div onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setToc(false) }}><PageToc items={titles} /></div></Drawer>}
        </div>
      </div>
      <div className="ds-docs-body" data-titles={many ? '' : undefined}>
        <aside className="ds-docs-side"><DocsMenu groups={groups} current={current} label={text.pages_} /></aside>
        <main ref={keepFocus} id="ds-main" tabIndex={-1} className="ds-docs-main">
          <article>
            <header className="ds-docs-head"><h1 className="ds-title-2">{title}</h1>{lead && <p>{lead}</p>}</header>
            <div className="ds-docs-text">{children}</div>
          </article>
          {(updated || editHref) && <p className="ds-docs-end">{updated && <span>{text.updated} {day(updated)}</span>}{editHref && <Link href={editHref} external={/^https?:/.test(editHref)}>{text.editPage}</Link>}</p>}
          {(previous || next) && (
            <nav className="ds-docs-turn" aria-label={text.pages_}>
              {previous && <AppLink href={previous.href} rel="prev"><small><ArrowLeft aria-hidden="true" />{text.previous}</small><span>{previous.label}</span></AppLink>}
              {next && <AppLink href={next.href} rel="next"><small>{text.next}<ArrowRight aria-hidden="true" /></small><span>{next.label}</span></AppLink>}
            </nav>
          )}
        </main>
        {many && <aside className="ds-docs-titles"><PageToc key={current} items={titles} /></aside>}
      </div>
      {(links.length > 0 || note) && <footer className="ds-site-foot">{note && <p>{note}</p>}{links.length > 0 && <ul className="ds-list-reset">{links.map((l) => <li key={l.href}><Link href={l.href} quiet external={l.external}>{l.label}</Link></li>)}</ul>}</footer>}
    </div>
  )
}
