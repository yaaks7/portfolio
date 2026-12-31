'use client'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { AppLink, useText } from '../../lib/text'

/**
 * The title of a page and its main action.
 * @use First thing in every page of an app. It holds the only h1.
 * @avoid A landing page, where the title is part of the first screen.
 * @example
 * <PageHeader title="Recipes" text="24 saved, 3 to try this week." actions={<Button variant="primary" icon={<Plus />}>New recipe</Button>} />
 * @example
 * const [on, setOn] = useState(false)
 * <PageHeader picture={<Picture src="/harbour.jpg" alt="" ratio="1 / 1" />} title="Low Water" text="12 episodes, 1 new in the last 7 days." actions={<ToggleButton pressed={on} onChange={setOn} icon={on ? <Check /> : <Plus />}>Follow</ToggleButton>} />
 */
export function PageHeader({ title, text, crumbs, picture, meta, actions, size = 'md' }: {
  title: string
  /** One sentence that gives the state of the page, not a description of it. On a page people open each day, the date comes first: "Thursday 4 March. On track." */
  text?: ReactNode
  /** Breadcrumbs above the title. */
  crumbs?: ReactNode
  /** What the page is about, when people know it by its picture: a cover, a logo, an Avatar. Beside the title, above it on a phone. The size is set here. */
  picture?: ReactNode
  /** Badges or dates on a line under the title. */
  meta?: ReactNode
  /** One primary button at most. */
  actions?: ReactNode
  /** lg for an article, or a page with one subject and little else. In Trame it takes a third of a computer screen: not above a grid people came to see. */
  size?: 'md' | 'lg'
}) {
  return (
    <header className="ds-pagehead">
      {crumbs}
      <div className="ds-pagehead-line" data-picture={picture ? '' : undefined}>
        {picture && <div className="ds-pagehead-picture">{picture}</div>}
        <div className="ds-pagehead-words">
          <h1 className={size === 'lg' ? 'ds-title-1' : 'ds-title-2'}>{title}</h1>
          {text && <p className="ds-pagehead-text">{text}</p>}
        </div>
        {actions && <div className="ds-pagehead-actions">{actions}</div>}
      </div>
      {meta && <div className="ds-pagehead-meta">{meta}</div>}
    </header>
  )
}

/**
 * The top of a screen people open many times a day: a face or a picture, then the one sentence that matters.
 * @use The home of a phone app, first thing in AppShell. It holds the only h1, so there is no PageHeader. The style decides how strong it is.
 * @avoid A page of work, or a second one on the same screen. In Trame it is the inverted block of the screen, so no Cell has tone="strong" under it.
 * @example
 * <Opening title="You slept less on work days" text="6 h 52 a night this week, goal 7 h 30" face={<AgentFace name="Agent" size={160} />} />
 */
export function Opening({ face, title, text, children }: {
  /** An AgentFace, an Avatar or a `Picture`, which takes 112 pixels here. */
  face?: ReactNode
  /** What is true today, in under eight words. While it loads, what will be here: "Where you stopped". For something to resume, what is left: "32 min left", and its name in `text`. */
  title: string
  /** The figure behind the sentence. */
  text?: ReactNode
  /** One button, when there is something to do now. */
  children?: ReactNode
}) {
  return (
    <header className="ds-opening">
      {face}
      <h1 className="ds-title-2">{title}</h1>
      {text && <p>{text}</p>}
      {children && <div className="ds-opening-do">{children}</div>}
    </header>
  )
}

/**
 * A part of a page, with its title.
 * @use Every group of content in a page. It sets the distance between groups, so nothing else has to.
 * @avoid Inside a Frame: use Cell, with a title in it.
 * @example
 * <Section title="This week" action={<Link href="/week">See all</Link>}><p>Three sessions left.</p></Section>
 */
export function Section({ title, text, action, children, className, id }: {
  title?: string
  text?: ReactNode
  /** One link or one small button on the right of the title. */
  action?: ReactNode
  children: ReactNode
  className?: string
  /** So that a link or PageToc can reach it. */
  id?: string
}) {
  return (
    <section id={id} className={cx('ds-section', className)}>
      {title && <header className="ds-section-head"><div><h2 className="ds-title-3">{title}</h2>{text && <p>{text}</p>}</div>{action}</header>}
      {children}
    </section>
  )
}

/**
 * A box for one thing among several of the same kind.
 * @use Things people recognize by their picture, in a grid: a course, a project, an album. With `href`, the whole box opens it.
 * @avoid Grouping parts of a page: use Section. Figures of a dashboard: use Frame and Cell. A box inside a box: never.
 * @example
 * <Card href="/courses/probability" title="Probability" text="12 lessons, 4 done" foot={<Badge>Next: Kelly</Badge>} />
 */
export function Card({ title, text, media, href, action, foot, level = 3, children }: {
  title: string
  text?: ReactNode
  /** A picture or a drawing at the top, edge to edge. */
  media?: ReactNode
  href?: string
  /** A small button or a menu at the top right. It stays separate from the link. */
  action?: ReactNode
  /** Last line: badges, a date, a price. */
  foot?: ReactNode
  /** 2 when the cards come right under the title of the page, without a Section. */
  level?: 2 | 3
  children?: ReactNode
}) {
  const Title = `h${level}` as const
  return (
    <article className="ds-card" data-link={href ? '' : undefined}>
      {media && <div className="ds-card-media">{media}</div>}
      <div className="ds-card-body">
        <div className="ds-card-head"><Title className="ds-title-4">{href ? <AppLink href={href} className="ds-card-link">{title}</AppLink> : title}</Title>{action && <div className="ds-card-action">{action}</div>}</div>
        {text && <p className="ds-card-text">{text}</p>}
        {children}
        {foot && <div className="ds-card-foot">{foot}</div>}
      </div>
    </article>
  )
}

/**
 * Cards or pictures side by side, as many as fit.
 * @use Around Card, Picture or any set of equal blocks.
 * @avoid Parts of a screen with different sizes: use Frame and Row.
 * @example
 * <CardGrid><Card title="Drums" /><Card title="Bass" /><Card title="Piano" /></CardGrid>
 */
export function CardGrid({ min = 260, phone, loading, ratio, children }: {
  /** Smallest width of one block, in pixels. 200 for covers and other small pictures. */
  min?: number
  /** 2: two by two on a phone, for cards people know by their picture. */
  phone?: 2
  /** The cards are on their way: shows six empty ones, or as many as you say. */
  loading?: boolean | number
  /** With `loading`, the shape of the picture at the top, such as `1 / 1`. */
  ratio?: string
  children?: ReactNode
}) {
  const text = useText(), size = { '--min': `${min}px` } as never
  if (loading) return <div className="ds-cardgrid" data-phone={phone} role="status" style={size}><span className="ds-sr">{text.loading}</span>{Array.from({ length: loading === true ? 6 : loading }, (_, i) => <div key={i} className="ds-card" aria-hidden="true">{ratio && <span className="ds-skeleton ds-card-wait" style={{ aspectRatio: ratio }} />}<div className="ds-card-body"><span className="ds-skeleton" style={{ width: '70%' }} /><span className="ds-skeleton" style={{ width: '45%' }} /></div></div>)}</div>
  return <div className="ds-cardgrid" data-phone={phone} style={size}>{children}</div>
}

/**
 * A main part and a smaller one on its right. On a narrow screen, one after the other.
 * @use The page of one thing: a product with its price, a person with their details, a project with its dates.
 * @avoid Figures and charts: use Frame and Row. A list and what it opens: use ListDetail. Two parts people resize: use SplitPane.
 * @example
 * <Columns side={<><Price large value={40} currency="EUR" /><Button variant="primary" full>Write to Robin</Button></>}><Picture src="/room.jpg" alt="The lamp on a pale desk" /></Columns>
 */
export function Columns({ side, children, sticky, sideFirst }: {
  /** The smaller part. Its blocks are 20 pixels apart. */
  side: ReactNode
  /** The main part. */
  children: ReactNode
  /** The smaller part stays in view while the main one scrolls. */
  sticky?: boolean
  /** On a narrow screen, the smaller part comes first: a cover with its button before a long list. */
  sideFirst?: boolean
}) {
  const main = <div className="ds-columns-main">{children}</div>, aside = <div className="ds-columns-side" data-sticky={sticky || undefined}>{side}</div>
  return <div className="ds-columns-box"><div className="ds-columns" data-first={sideFirst ? 'side' : undefined}>{sideFirst ? <>{aside}{main}</> : <>{main}{aside}</>}</div></div>
}

/**
 * One setting: its name on the left, its control on the right.
 * @use Settings pages. Put several inside one SettingList.
 * @avoid A form sent with a button: use Form.
 * @example
 * <SettingList>
 *   <Setting title="Language" text="Used in menus and emails."><Select label="Language" hideLabel defaultValue="en" options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }]} /></Setting>
 *   <Setting title="Night mode"><Switch label="Night mode" hideLabel /></Setting>
 * </SettingList>
 */
export function Setting({ title, text, children }: {
  title: string
  /** What it changes, in one sentence. */
  text?: ReactNode
  /** One control, with the same label as the title and `hideLabel`. */
  children: ReactNode
}) {
  return <div className="ds-setting"><div><p className="ds-setting-title">{title}</p>{text && <p className="ds-setting-text">{text}</p>}</div><div className="ds-setting-control">{children}</div></div>
}
/**
 * Settings one under the other.
 * @use Around Setting.
 */
export function SettingList({ children }: { children: ReactNode }) {
  return <div className="ds-settings">{children}</div>
}

/**
 * A thin line, with or without a word.
 * @use Between two ways of doing something: "or".
 * @avoid Between sections or list items: Section and List already separate them.
 * @example
 * <Divider>or</Divider>
 */
export function Divider({ children }: { children?: ReactNode }) {
  return children ? <div className="ds-divider"><span>{children}</span></div> : <hr className="ds-divider" />
}
