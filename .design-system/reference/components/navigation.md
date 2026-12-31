<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Navigation

How the user moves.

`import { Link, Tabs } from '@/ds'`

## Link

A link inside text.

- Use it when: Going to another page or another site from a sentence or a list.
- Not for: Starting an action: use Button. The main action of a page: use ButtonLink.

```tsx
<p>Read <Link href="/guide">the guide</Link> or <Link href="https://example.com" external>the source</Link>.</p>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `href` required | `string` |  |  |
| `children` required | `ReactNode` |  |  |
| `external` | `boolean` |  | Another site: opens in a new tab and shows an arrow. |
| `quiet` | `boolean` |  | No underline until the pointer is on it. Only in lists made of links. |

## Tabs

Parts of one page, one shown at a time.

- Use it when: Two to six parts of the same subject that people do not need to compare: details, history, files.
- Not for: Going to another page: use TopBar. Changing how one thing is shown: use Segments. Steps in order: use Steps.

```tsx
<Tabs label="Course" tabs={[{ value: 'lessons', label: 'Lessons', content: <p>Twelve lessons.</p> }, { value: 'notes', label: 'Notes', count: 3, content: <p>Three notes.</p> }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `tabs` required | `{ value: string; label: string; count?: number; disabled?: boolean; content: ReactNode }[]` |  |  |
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `keep` | `boolean` |  | The hidden panels stay alive: what people typed there, or how far they went, is not lost. |
| `onChange` | `(value: string) => void` |  |  |

## TopBar

Navigation across the top.

- Use it when: Two to six main pages, on a desktop. AppShell places it for you.
- Not for: More than six pages, or pages in groups: use SideBar. Parts of one page: use Tabs.

```tsx
<TopBar brand="Lumen" current="/courses" items={[{ href: '/', label: 'Today' }, { href: '/courses', label: 'Courses' }, { href: '/notes', label: 'Notes', count: 3 }]} actions={<IconButton label="Search" icon={<Search />} />} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` | `NavItem[]` | `[]` | The same list works in the three bars. |
| `current` required | `string` |  | Path of the page on screen. The item with the longest matching start is marked. |
| `brand` required | `ReactNode` |  | Name of the product, or its logo. |
| `home` | `string` | `'/'` |  |
| `actions` | `ReactNode` |  | On the right: search, account. At most three things. |

## SideBar

Navigation down the side.

- Use it when: More than six pages, or pages in groups. AppShell places it for you.
- Not for: A site people read: use TopBar. A list of things to open next to their detail: use List.

```tsx
<SideBar brand="Lumen" current="/tasks" items={[
  { href: '/', label: 'Today', icon: <Sun /> },
  { href: '/tasks', label: 'Tasks', icon: <ListTodo />, count: 4 },
  { href: '/health', label: 'Health', icon: <HeartPulse />, group: 'Life' },
  { href: '/money', label: 'Money', icon: <Wallet /> },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `NavItem[]` |  | The same list works in the three bars. |
| `current` required | `string` |  | Path of the page on screen. The item with the longest matching start is marked. |
| `brand` | `ReactNode` |  |  |
| `home` | `string` | `'/'` |  |
| `top` | `ReactNode` |  | Under the name: a search field, a button. |
| `foot` | `ReactNode` |  | At the bottom: the account. |

## AccountMenu

The person signed in, and what they can do with their account.

- Use it when: Once per app: at the end of TopBar, or at the foot of SideBar.
- Not for: Settings of one page: use Menu.

```tsx
<AccountMenu name="Robin Hale" detail="robin@example.com" items={[{ label: 'Settings', href: '/settings' }, 'separator', { label: 'Sign out' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  |  |
| `detail` | `string` |  | Second line: an email, a plan. |
| `src` | `string` |  | Picture of the person. |
| `items` required | `MenuEntry[]` |  |  |
| `compact` | `boolean` |  | Only the picture. For TopBar. |

## BottomBar

Navigation at the bottom of a phone.

- Use it when: Two to five main pages. AppShell shows it on phones for you.
- Not for: Actions. A desktop.

```tsx
<BottomBar current="/" items={[{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo />, count: 4 }, { href: '/you', label: 'You', icon: <UserRound /> }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `NavItem[]` |  | The same list works in the three bars. |
| `current` required | `string` |  | Path of the page on screen. The item with the longest matching start is marked. |
| `more` | `ReactNode` |  | One more slot at the end, for a menu button. AppShell fills it when there are too many pages. |

## CommandPalette

Finds any page or action from the keyboard.

- Use it when: Once per app with more than ten pages or actions. It opens with Ctrl K, or Cmd K on a Mac.
- Not for: The only way to reach something. Search inside one list: use SearchField.

```tsx
const [open, setOpen] = useState(false)
<Button onClick={() => setOpen(true)}>Search</Button>
<CommandPalette open={open} onOpenChange={setOpen} commands={[
  { id: 'today', label: 'Today', group: 'Pages', onSelect: () => {} },
  { id: 'new', label: 'New task', group: 'Actions', hint: 'N', onSelect: () => {} },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `commands` required | `Command[]` |  |  |
| `open` required | `boolean` |  |  |
| `onOpenChange` required | `(open: boolean) => void` |  |  |
| `placeholder` | `string` |  |  |
| `shortcut` | `boolean` | `true` | Listens to Ctrl K and Cmd K. |

## Breadcrumbs

Where the page sits. On a phone it becomes one link to the page above.

- Use it when: Pages at least two levels deep.
- Not for: First level pages. Steps of a form: use Steps.

```tsx
<Breadcrumbs items={[{ label: 'Courses', href: '/courses' }, { label: 'Probability', href: '/courses/probability' }, { label: 'The Kelly stake' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ label: string; href?: string }[]` |  |  |

## Pagination

Moves through a long list, page by page.

- Use it when: More than about 50 results that people look through.
- Not for: A feed or a chat: load more while scrolling. Fewer than two pages: it hides itself.

```tsx
const [p, setP] = useState(4)
<Pagination page={p} count={12} onChange={setP} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `page` required | `number` |  | Starts at 1. |
| `count` required | `number` |  | Number of pages. |
| `onChange` required | `(page: number) => void` |  |  |
| `label` | `string` |  | Replaces "Page" for screen readers. |

## Steps

Where the user is in a task made of steps.

- Use it when: A form or a setup cut in two to six steps, always in the same order.
- Not for: Free movement between parts: use Tabs. How much is done: use Progress.

```tsx
<Steps current={1} steps={['Address', 'Delivery', 'Payment']} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `steps` required | `string[]` |  | Name of each step, one or two words. |
| `current` required | `number` |  | Starts at 0. |
| `onGo` | `(step: number) => void` |  | Lets people go back to a finished step. |

## PageToc

The titles of a long page. It follows the reading.

- Use it when: Lessons, guides, terms: pages longer than three screens with titles.
- Not for: Short pages. A phone: put it in a Drawer.

```tsx
<PageToc items={[{ id: 'idea', label: 'The idea' }, { id: 'formula', label: 'The formula' }, { id: 'limits', label: 'Limits', level: 2 }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ id: string; label: string; level?: 1 \| 2 }[]` |  | `id` is the id of the title in the page. |
| `title` | `ReactNode` |  |  |

## Types

What goes in the props above. Import them with `import type`.

### NavItem

| Field | Type | What it is |
|---|---|---|
| `href` required | `string` |  |
| `label` required | `string` |  |
| `icon` | `ReactNode` | A lucide icon element. Needed in BottomBar and in SideBar. |
| `count` | `number` | A small count, such as unread messages. |
| `group` | `string` | Puts a title above this item and the ones after it. SideBar only. |

### Command

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `label` required | `string` |  |
| `group` | `string` | Title above the commands of the same group. |
| `icon` | `ReactNode` |  |
| `hint` | `string` | On the right: where it goes, or a shortcut. |
| `words` | `string` | Other words people may type for it. |
| `onSelect` required | `() => void` |  |
