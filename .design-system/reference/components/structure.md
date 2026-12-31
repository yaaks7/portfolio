<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Structure

How a screen is divided.

`import { AppShell, PageHeader } from '@/ds'`

## AppShell

The page around the page: navigation, content, and the bar at the bottom of a phone.

- Use it when: Once, around every page of an app.
- Not for: A landing page, an article, a sign in page: use SiteShell.

```tsx
<AppShell brand="Lumen" current="/" items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo /> }]}>
  <PageHeader title="Today" />
</AppShell>
```

```tsx
<AppShell brand="Lumen" current="/" phoneBar={false} dock={<Composer onSend={() => {}} placeholder="Ask about your day" />} items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo /> }]}>
  <h1 className="ds-title-2">You slept 7 h 48</h1>
</AppShell>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `brand` required | `ReactNode` |  |  |
| `home` | `string` |  | Where the name leads. "/" without it. |
| `items` required | `NavItem[]` |  | Every main page. Empty for an app of one page: no bar shows at the bottom of a phone. On a phone up to five go in the bottom bar. From six, the first four and "More". Give each one an icon. |
| `current` required | `string` |  | Path of the page on screen. |
| `nav` | `'top' \| 'side'` | `'top'` | top: up to six pages. side: more pages, or groups. |
| `actions` | `ReactNode` |  | Search, notifications. |
| `account` | `ReactNode` |  | An AccountMenu. Set `compact` on it with nav="top". |
| `width` | `'page' \| 'reading' \| 'full'` | `'page'` | page: up to 1440 pixels. reading: one column of text. full: the whole window, for boards and editors. |
| `fill` | `boolean` |  | The page has the height of the window and its last block takes the room left. For a conversation, a board, a ListDetail. That block scrolls, not the page. |
| `dock` | `ReactNode` |  | Nothing shows when it is empty. Stays at the bottom of the screen, above the bar of the phone: a Composer, or the one button of a phone screen. It shows at every width: for a button that belongs in the page on a computer, write `dock={useMedia(NARROW) && button}`. |
| `phoneBar` | `boolean` | `true` | false: no bar at the top on a phone. For a screen that starts with its subject. |
| `children` required | `ReactNode` |  |  |

## PageHeader

The title of a page and its main action.

- Use it when: First thing in every page of an app. It holds the only h1.
- Not for: A landing page, where the title is part of the first screen.

```tsx
<PageHeader title="Recipes" text="24 saved, 3 to try this week." actions={<Button variant="primary" icon={<Plus />}>New recipe</Button>} />
```

```tsx
const [on, setOn] = useState(false)
<PageHeader picture={<Picture src="/harbour.jpg" alt="" ratio="1 / 1" />} title="Low Water" text="12 episodes, 1 new in the last 7 days." actions={<ToggleButton pressed={on} onChange={setOn} icon={on ? <Check /> : <Plus />}>Follow</ToggleButton>} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  |  |
| `text` | `ReactNode` |  | One sentence that gives the state of the page, not a description of it. On a page people open each day, the date comes first: "Thursday 4 March. On track." |
| `crumbs` | `ReactNode` |  | Breadcrumbs above the title. |
| `picture` | `ReactNode` |  | What the page is about, when people know it by its picture: a cover, a logo, an Avatar. Beside the title, above it on a phone. The size is set here. |
| `meta` | `ReactNode` |  | Badges or dates on a line under the title. |
| `actions` | `ReactNode` |  | One primary button at most. |
| `size` | `'md' \| 'lg'` | `'md'` | lg for an article, or a page with one subject and little else. In Trame it takes a third of a computer screen: not above a grid people came to see. |

## Section

A part of a page, with its title.

- Use it when: Every group of content in a page. It sets the distance between groups, so nothing else has to.
- Not for: Inside a Frame: use Cell, with a title in it.

```tsx
<Section title="This week" action={<Link href="/week">See all</Link>}><p>Three sessions left.</p></Section>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `string` |  |  |
| `text` | `ReactNode` |  |  |
| `action` | `ReactNode` |  | One link or one small button on the right of the title. |
| `children` required | `ReactNode` |  |  |
| `id` | `string` |  | So that a link or PageToc can reach it. |

## Frame

The outer frame of a screen, cut in cells by thin lines. It carries the ornament of the style.

- Use it when: A screen that shows several things at once: a dashboard, a place of work. One per screen.
- Not for: Lists and settings: use Section. Forms: a plain page is calmer. A lesson: use LessonPage.

```tsx
<Frame>
  <Row cols="2fr 1fr"><Cell><Stat label="Read this month" value="412 pages" /></Cell><Cell><Stat label="Streak" value="18 days" /></Cell></Row>
</Frame>
```

## Row

A line of cells inside a Frame.

- Use it when: Directly inside Frame. One Row per line.
- Not for: Outside a Frame: use CardGrid or FieldGroup.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `cols` | `string` | `'1fr'` | Grid syntax, such as "2fr 1fr". |
| `phone` | `1 \| 2` | `1` | Columns on a phone. 2 for a row of figures. |
| `children` required | `ReactNode` |  |  |

## Cell

One region of a Frame. Cells touch each other and share a line.

- Use it when: Directly inside Row, or alone in a Frame when it takes the full width.
- Not for: Adding a gap, a shadow or a Card around or inside it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `'plain' \| 'strong' \| 'alert'` | `'plain'` | strong: the row of key figures. alert: the one thing that needs the user, the style draws it. Leave the title in the color of the text. |
| `pad` | `boolean` | `true` | false: a signature chart that touches the edges of its cell. |
| `foot` | `ReactNode` |  | Controls under a chart that touches the edges, such as the choice of a period. They line up with its title. |
| `as` | `'section' \| 'div' \| 'aside' \| 'header' \| 'main' \| 'nav'` | `'section'` |  |

## Card

A box for one thing among several of the same kind.

- Use it when: Things people recognize by their picture, in a grid: a course, a project, an album. With `href`, the whole box opens it.
- Not for: Grouping parts of a page: use Section. Figures of a dashboard: use Frame and Cell. A box inside a box: never.

```tsx
<Card href="/courses/probability" title="Probability" text="12 lessons, 4 done" foot={<Badge>Next: Kelly</Badge>} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  |  |
| `text` | `ReactNode` |  |  |
| `media` | `ReactNode` |  | A picture or a drawing at the top, edge to edge. |
| `href` | `string` |  |  |
| `action` | `ReactNode` |  | A small button or a menu at the top right. It stays separate from the link. |
| `foot` | `ReactNode` |  | Last line: badges, a date, a price. |
| `level` | `2 \| 3` | `3` | 2 when the cards come right under the title of the page, without a Section. |
| `children` | `ReactNode` |  |  |

## CardGrid

Cards or pictures side by side, as many as fit.

- Use it when: Around Card, Picture or any set of equal blocks.
- Not for: Parts of a screen with different sizes: use Frame and Row.

```tsx
<CardGrid><Card title="Drums" /><Card title="Bass" /><Card title="Piano" /></CardGrid>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `min` | `number` | `260` | Smallest width of one block, in pixels. 200 for covers and other small pictures. |
| `phone` | `2` |  | 2: two by two on a phone, for cards people know by their picture. |
| `loading` | `boolean \| number` |  | The cards are on their way: shows six empty ones, or as many as you say. |
| `ratio` | `string` |  | With `loading`, the shape of the picture at the top, such as `1 / 1`. |
| `children` | `ReactNode` |  |  |

## Accordion

Titles that open to show their text.

- Use it when: Questions and answers, options few people need.
- Not for: Anything most people must read: leave it open. Parts of equal weight: use Tabs.

```tsx
<Accordion items={[{ title: 'Can I change my plan?', content: 'Yes, at any time. The change starts the next month.' }, { title: 'Is there a trial?', content: 'Fourteen days, without a card.' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ title: string; /** On the right: a count, a state. */ aside?: ReactNode; content: ReactNode; disabled?: boolean }[]` |  |  |
| `multiple` | `boolean` |  | Several can stay open. |
| `open` | `number[]` |  | Positions open at first, starting at 0. |

## Carousel

A row that slides sideways, with the finger or with buttons. It never moves by itself.

- Use it when: Browsing things of the same kind when only a few fit: courses, products, photos.
- Not for: Things people must see: they miss what is hidden. Use CardGrid.

```tsx
<Carousel label="Continue" item={240}><Card title="Kelly" text="Lesson 4" /><Card title="Variance" text="Lesson 5" /><Card title="Ruin" text="Lesson 6" /><Card title="Edge" text="Lesson 7" /></Carousel>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `item` | `number` | `280` | Width of one item in pixels. |
| `children` required | `ReactNode` |  |  |

## ListDetail

A list on the left and the thing that is open on the right. On a phone, one at a time, with a way back.

- Use it when: Messages, orders, files, contacts: people open one, then the next. In an AppShell with `width="full"` and `fill`.
- Not for: Two things used together: use SplitPane. A detail of three lines: use a Drawer over the list.

```tsx
const [open, setOpen] = useState<string>()
<ListDetail height={340} label="Order" head={<h2 className="ds-title-4">Order {open}</h2>} onBack={() => setOpen(undefined)} empty={{ title: 'Choose an order' }}
  list={<List label="Orders">{['A-2041', 'A-2040', 'A-2039'].map((id) => <ListItem key={id} title={id} text="2 products" aside="€84" current={id === open} onClick={() => setOpen(id)} />)}</List>}
  detail={open && <KeyValue items={[{ label: 'Delivery', value: 'Tuesday 12 May' }, { label: 'Total', value: '€84.00', strong: true }]} />} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `string` |  | Name of the page, above the list. It is the h1: no PageHeader on this screen. On a phone, screen readers still hear it when a detail is open. |
| `actions` | `ReactNode` |  | At the right of the title: an IconButton to add one. |
| `label` required | `string` |  | What the detail is, in one word: "Order". Read by screen readers. |
| `list` required | `ReactNode` |  | A List, a ConversationList, with a SearchField above when it has more than about twenty lines and people know what they look for. |
| `detail` | `ReactNode` |  | What is open. Leave it out when nothing is. For an address that leads to nothing, a Placeholder of kind empty. It keeps a width that can be read, except with `flush`. |
| `head` | `ReactNode` |  | Stays above the detail: its title and one or two actions. The way back sits before it on a phone. |
| `onBack` required | `() => void` |  | Closes the detail. Only used when there is room for one of the two. |
| `empty` | `{ title: string; text?: string }` |  | On a wide screen, before anything is open. |
| `flush` | `boolean` |  | No space around the detail. For a MessageThread, a table, an editor. |
| `height` | `number \| string` | `'100%'` |  |

## Opening

The top of a screen people open many times a day: a face or a picture, then the one sentence that matters.

- Use it when: The home of a phone app, first thing in AppShell. It holds the only h1, so there is no PageHeader. The style decides how strong it is.
- Not for: A page of work, or a second one on the same screen. In Trame it is the inverted block of the screen, so no Cell has tone="strong" under it.

```tsx
<Opening title="You slept less on work days" text="6 h 52 a night this week, goal 7 h 30" face={<AgentFace name="Agent" size={160} />} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `face` | `ReactNode` |  | An AgentFace, an Avatar or a `Picture`, which takes 112 pixels here. |
| `title` required | `string` |  | What is true today, in under eight words. While it loads, what will be here: "Where you stopped". For something to resume, what is left: "32 min left", and its name in `text`. |
| `text` | `ReactNode` |  | The figure behind the sentence. |
| `children` | `ReactNode` |  | One button, when there is something to do now. |

## Columns

A main part and a smaller one on its right. On a narrow screen, one after the other.

- Use it when: The page of one thing: a product with its price, a person with their details, a project with its dates.
- Not for: Figures and charts: use Frame and Row. A list and what it opens: use ListDetail. Two parts people resize: use SplitPane.

```tsx
<Columns side={<><Price large value={40} currency="EUR" /><Button variant="primary" full>Write to Robin</Button></>}><Picture src="/room.jpg" alt="The lamp on a pale desk" /></Columns>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `side` required | `ReactNode` |  | The smaller part. Its blocks are 20 pixels apart. |
| `children` required | `ReactNode` |  | The main part. |
| `sticky` | `boolean` |  | The smaller part stays in view while the main one scrolls. |
| `sideFirst` | `boolean` |  | On a narrow screen, the smaller part comes first: a cover with its button before a long list. |

## Setting

One setting: its name on the left, its control on the right.

- Use it when: Settings pages. Put several inside one SettingList.
- Not for: A form sent with a button: use Form.

```tsx
<SettingList>
  <Setting title="Language" text="Used in menus and emails."><Select label="Language" hideLabel defaultValue="en" options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }]} /></Setting>
  <Setting title="Night mode"><Switch label="Night mode" hideLabel /></Setting>
</SettingList>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  |  |
| `text` | `ReactNode` |  | What it changes, in one sentence. |
| `children` required | `ReactNode` |  | One control, with the same label as the title and `hideLabel`. |

## SettingList

Settings one under the other.

- Use it when: Around Setting.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  |  |

## Divider

A thin line, with or without a word.

- Use it when: Between two ways of doing something: "or".
- Not for: Between sections or list items: Section and List already separate them.

```tsx
<Divider>or</Divider>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` | `ReactNode` |  |  |

## ScrollArea

A part of the page that scrolls by itself, with thin bars.

- Use it when: A panel with a fixed height: a list next to a detail, a log.
- Not for: The page itself. Two areas that scroll one inside the other.

```tsx
<ScrollArea label="Log" height={120}>{Array.from({ length: 12 }, (_, i) => <p key={i}>Line {i + 1}</p>)}</ScrollArea>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. The area can take the focus, so that the arrow keys scroll it. |
| `height` required | `number \| string` |  |  |
| `children` required | `ReactNode` |  |  |

## SiteShell

The page around a page that is not inside an app: the bar at the top, the content, the foot.

- Use it when: A landing page, an article, a sign in page, a public page. On a phone the links go behind a menu button.
- Not for: A page people come back to every day to do something: use AppShell.

```tsx
<SiteShell brand="Tideline" current="/" items={[{ href: '/harbours', label: 'Harbours' }, { href: '/price', label: 'Price' }]} actions={<ButtonLink href="/start" size="sm">Sign in</ButtonLink>} links={[{ href: '/help', label: 'Help' }, { href: '/privacy', label: 'Privacy' }]} note="Made for small boats.">
  <h2 className="ds-title-2">Know the water</h2>
</SiteShell>
```

```tsx
<SiteShell brand="Noor Haddad" current="/work" items={[{ href: '/work', label: 'Work' }, { href: '/contact', label: 'Contact' }]} languages={[{ lang: 'en', label: 'English', href: '/work' }, { lang: 'fr', label: 'Français', href: '/fr/work' }]}>
  <h2 className="ds-title-2">Work</h2>
</SiteShell>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `brand` required | `ReactNode` |  | Name of the product, or its logo. |
| `home` | `string` | `'/'` |  |
| `items` | `Pick<NavItem, 'href' \| 'label'>[]` | `[]` | Two to five links at the top. |
| `current` | `string` | `''` | Path of the page on screen. |
| `actions` | `ReactNode` |  | On the right: one button, two at most. They stay visible on a phone. |
| `languages` | `{ lang: string; label: string; href: string }[]` | `[]` | The same page in each language of the site, the one on screen too. The name of a language is written in that language. The `lang` or the `locale` of DesignSystem says which one is on screen. |
| `columns` | `{ title: string; links: { href: string; label: string }[] }[]` | `[]` | At the foot of the page, for a site with more pages than the bar can hold: two to four groups of links. |
| `links` | `{ href: string; label: string; /** Another site. */ external?: boolean }[]` | `[]` | The last line of the page: help, terms, privacy. |
| `note` | `ReactNode` |  | One sentence at the foot of the page. |
| `width` | `'page' \| 'reading' \| 'form'` | `'page'` | page: up to 1440 pixels. reading: one column of text. form: a narrow column, in the middle of the height. |
| `children` required | `ReactNode` |  |  |

## SplitPane

Two areas with a border that can be moved. On a narrow screen they go one above the other.

- Use it when: Work that needs two things at once: a text and its translation, a file and its preview, a problem and the code that solves it. As a whole page: `flush`, `className="px-[var(--ds-gutter)]"` on what each area holds, in an AppShell with `width="full"` and `fill`.
- Not for: Fixed parts of a page: use Row. A list and what it opens: use ListDetail. A lesson with a text and a short exercise: use LessonPage.

```tsx
<SplitPane height={220} start={<p>The lesson</p>} end={<p>The exercise</p>} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `start` required | `ReactNode` |  |  |
| `end` required | `ReactNode` |  |  |
| `initial` | `number` | `0.5` | Share of the width given to the first area, from 0 to 1. |
| `min` | `number` | `280` | Smallest width of each area, in pixels. Under twice this width, one goes above the other: 430 does it when AppShell becomes a phone. |
| `height` | `number \| string` | `'100%'` | Give it one: the areas scroll inside. |
| `flush` | `boolean` |  | No space next to the border. For an editor or a table that brings its own. |
| `onResize` | `(share: number) => void` |  | The new share, when the border is released. Save it to find it again. |
