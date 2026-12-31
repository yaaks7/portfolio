# A documentation

The guide and the reference of a tool. The parts are `DocsShell` and `DocsSearch` in `@/ds/docs`, `RichText` in `@/ds/text`, `CodeTabs` and `Parameters` in `@/ds/code`. Start from `docs.tsx`. It needs `--add=text,code`.

One page is not a documentation. It is `SiteShell`, `PageHeader` and `RichText`, as in `article.tsx`. From three pages, use this one.

## Which pages

| Group | What it holds | Order |
|---|---|---|
| Start | Install. Then one first result, from the empty folder to something people see | Always first, two pages |
| Guides | One task for each page, named by what people want: "Join two files", not "The join module" | The most common task first |
| Reference | Commands, options, settings, errors. Everything, without a story | The order in which people meet them |

- A group with one page joins its neighbor. No group "Introduction", no page "Overview": the first page says what the tool is in one sentence, then installs it.
- A title in the menu has one to four words. The h1 is the same, or a little longer.
- In the tab: the name in the menu, then the tool. "Install, Tamis".
- `lead` says what people can do once they have read the page. It is not a summary of the page.
- A page answers one question. Past 1,500 words, or eight titles, cut it in two.
- What the user did not tell you, and what the code does not show, is not in the page. Read the code for the names, the defaults and the errors: never write a default from memory. Give the user the list of what you could not check.

## What a page looks like

- Text first, one or two sentences, then the code. Code never comes without the sentence that says what it does.
- A command that people type is a block of code, with `shell` after the three back quotes. No `$` in front: people copy it. What it prints is a comment under it when it is one line, or a second block with `text`.
- A file has its name: `title="tamis.json"`. The line that matters is marked: `{3}`.
- The same command for several tools: one block for each, one after the other, with `tab="npm"`. The label is always written the same way in the whole site, so that a choice holds everywhere. Order: npm, pnpm, yarn, bun. Languages: the one most readers use first.
- Two callouts in a page at most. `[!WARNING]` before the command that can lose something, not after. `[!NOTE]` for a fact beside the way. `[!TIP]` for something shorter. `[!IMPORTANT]` is rare.
- Options are a `parameters` block, with a `title` for screen readers, never a table: a table with four columns does not fit a phone. A table with two or three short columns is fine.
- No picture of a terminal or of code. A picture of a screen only when words do not say where to press.
- The page has no effect, no `Scene`, no face, no primary button. The style is in the letters and the lines.

### What the Markdown understands

~~~~markdown
```ts title="app.ts" {2,4-6}
A file with its name, and lines to notice.
```

```shell tab="npm"
npm install tamis
```

```shell tab="pnpm"
pnpm add tamis
```

> [!WARNING] A title, if it needs one
> The text.

```parameters title="Options of filter"
--where: condition, required
  A line stays when it is true. See [Filter rows](/docs/filter).
--limit: number = 20
  How many lines to print.
```
~~~~

A link to another page is its address, `/docs/filter`. To a title of it: `/docs/filter#by-date`. The end is the title in small letters without accents, with a dash for each space. When two titles have the same words, the second one ends with `-2`.

## Where the pages live

One file of Markdown for each page, without its h1. One file for the menu, with what is not in the text: address, name in the menu, `lead`, day of the last change. The order of the menu is the order of "Previous" and "Next".

```ts
// src/docs/menu.ts
export const MENU = [
  { title: 'Start', pages: [{ href: '/docs', file: 'install', label: 'Install', title: 'Install Tamis', lead: 'Tamis sorts, filters and joins CSV files.', updated: '2026-11-20' }] },
]
```

**Vite.** The search has its own file, so that nobody downloads all the pages before they search:

```ts
// src/docs/all.ts
const files = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default', eager: true })
export const PAGES = MENU.flatMap((g) => g.pages).map((p) => ({ href: p.href, title: p.title, text: `${p.lead}\n\n${files[`./${p.file}.md`]}` }))

// The screen, outside the component
const load = () => import('./all').then((m) => m.PAGES)
const pages = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default' }) // One page at a time: pages['./install.md']()
```

**Next.js.** The page reads its file on the server and gives the text to a component with `'use client'`. The search reads one address, made once at build:

```ts
// app/docs.json/route.ts
export const dynamic = 'force-static' // With `cacheComponents: true` in next.config.ts, as in a new project: no such line, and 'use cache' first in readAllPages
export const GET = async () => Response.json(await readAllPages())

// The screen, outside the component
const load = () => fetch('/docs.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
```

The addresses of the pages are known at build: `generateStaticParams` in `app/docs/[[...slug]]/page.tsx` gives them, from the menu. Without it, a new project of Next.js does not build.

`updated` is the day the page last changed, from the history of the file: `git log -1 --format=%cs -- src/docs/install.md`. Not the day of the build. When you cannot know it, leave it out.

## The search

- Always there from ten pages, and useful from five. Under five, leave it out: the menu is faster.
- It is the only search. No second field in the page.
- It reads the text of all the pages, ignores accents, forgives one wrong letter from four letters, and wants all the words on the same page. People see the sentence, and land on the right title.
- Pages of an old version are not in `load`. The release notes are: people look for the old name of an option.
- `Release` stands in `SiteShell`: the same `DocsSearch` goes in its `actions`, so that the bar does not change.
- About a thousand pages is the limit, or ten megabytes of text: past that, use a search service and keep `DocsShell`.

## Cases

- **An address that leads to nothing.** `DocsShell` stays, with its menu and its search. The title says it, and a `Placeholder kind="empty"` leads to the first page. In a site made of files, the host sends it with the code 404.
- **A page that loads.** The menu and the title are there, `<Skeleton lines={8} />` takes the place of the text.
- **A page that did not load.** `Placeholder kind="error"` in the place of the text, with a button that asks again.
- **Two versions.** The current one has the addresses without a number. The old one is at `/docs/v1`, with its own menu, and each page starts with `[!WARNING]` that leads to the same page of the current version. A `Select` in `actions` changes the version. With a single version, there is none.
- **Two languages.** `/docs` and `/fr/docs`, one menu for each, one `load` for each. A page that is not translated stays out of the menu of that language.
- **What changed between versions** is in the release notes, not in the pages: see [news](news.md). A page describes the tool of today.
- **A tool without a site.** `home="/docs"`, everywhere. No landing page is needed: the first page says what it is. `/` leads to it, `goToPath('/docs', { replace: true })`, and is not in the pages of `sitePages`.
- **An API over HTTP.** One page for each kind of thing, "Invoices". One title for each call, "Create an invoice". Then the address in a `text` block, a `parameters` block for what people send, the same call in `tab`, and the answer in `json`.

## Check

- One image to share is enough for the whole documentation.
- Copy each command and run it. A command you could not run is in the list you give the user.
- Follow every link, those to a title too.
- Search for three words that a reader would type, among them one error message.
- At 390 pixels: open the menu, change page, change tool in a `CodeTabs`.
