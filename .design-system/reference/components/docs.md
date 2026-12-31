<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Documentation

A guide or a reference with its menu and its search.

`import { DocsSearch, DocsShell } from '@/ds/docs'`

## DocsSearch

Finds a word in all the pages of a documentation, and leads to the right title. It reads the text, not only the titles, ignores accents and forgives one wrong letter. It needs no server: the pages are read when people open it.

- Use it when: Once, in the `search` of DocsShell. It brings its own button, and opens with Ctrl K, Cmd K or `/`.
- Not for: Pages and actions of an app: use CommandPalette. A list on the screen: use SearchField.

```tsx
// Outside the component, so that the texts are read once. In a real site: `() => fetch('/docs.json').then((r) => r.json())`.
const load = async () => [{ href: '/docs/filter', title: 'Filter rows', text: '## By date\n\nWrite the day as `2026-09-14`.' }]
<DocsSearch load={load} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `load` required | `() => Promise<DocsText[]>` |  | Gives every page: its address, its title, its Markdown. Declare it outside the component. It must fail when the texts do not come. |

## DocsShell

A page of a documentation: the menu on the left, the text in the middle, the titles of the page on the right. Below 1180 pixels the titles open from a button, and below 900 the menu too. The page before and the page after come from the menu. With more than 30 pages, only the group of the page on screen is open.

- Use it when: The guide or the reference of a tool, from three pages. It is the whole screen: no SiteShell or AppShell around it.
- Not for: One page to read: use SiteShell, PageHeader and RichText. A course with exercises: use LessonPage.

```tsx
<DocsShell brand="Tamis" title="Filter rows" lead="Keep the lines that match, drop the rest." current="/docs/filter"
  groups={[{ title: 'Start', pages: [{ href: '/docs', label: 'Install' }, { href: '/docs/filter', label: 'Filter rows' }] }, { title: 'Reference', pages: [{ href: '/docs/options', label: 'Options' }] }]}
  titles={[{ id: 'by-date', label: 'By date' }]} updated="2026-09-14">
  <RichText reading links>{`Write the condition after the name of the file.

## By date

Days are written \`2026-09-14\`.`}</RichText>
</DocsShell>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `brand` required | `ReactNode` |  | Name of the product, or its logo. |
| `home` | `string` | `'/'` |  |
| `items` | `{ href: string; label: string }[]` | `[]` | The other pages of the site, two or three. On a phone they are at the end of the menu. |
| `search` | `ReactNode` |  | A DocsSearch. From ten pages it is not a choice: people look for a word. |
| `actions` | `ReactNode` |  | One quiet link or button in the bar, such as the code of the project. |
| `groups` required | `DocsGroup[]` |  | The menu: two to six groups. The order of the pages is the order of "Previous" and "Next". |
| `current` required | `string` |  | Address of the page on screen, as written in `groups`. |
| `title` required | `string` |  | The h1. The same words as in the menu, or a little longer. |
| `lead` | `ReactNode` |  | What people can do after they read the page, in one sentence. |
| `titles` | `{ id: string; label: string; level?: 1 \| 2 }[]` | `[]` | `titlesOf(text)`. Shown from two titles. |
| `children` required | `ReactNode` |  | `<RichText reading links>`, and other components between two texts. While it loads: `<Skeleton lines={8} />`, with the menu and the title there already. |
| `updated` | `string` |  | Day of the last change of this page, such as "2026-09-14". Leave it out rather than give the day of the build. |
| `editHref` | `string` |  | Where people can correct the page. |
| `links` | `{ href: string; label: string; external?: boolean }[]` | `[]` | The last line of the page. |
| `note` | `ReactNode` |  |  |

## Types

What goes in the props above. Import them with `import type`.

### DocsGroup

| Field | Type | What it is |
|---|---|---|
| `title` required | `string` |  |
| `pages` required | `{ href: string; label: string }[]` | In the order people read them. |
