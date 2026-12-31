# A blog and release notes

Two pages people come back to. A blog says something. Release notes say what a new version changes for the person who uses the tool. The rest of the site follows [site](site.md).

## A blog

Start from `blog.tsx` for the list and `article.tsx` for one article.

**The title says what the blog is about**, so that a stranger knows whether to stay: "Walks of several days, with what went wrong". Never "Blog", "News" or "Our thoughts". The bar says "Walks", or "Writing" when there is no better word.

| Case | What to do |
|---|---|
| No article | No page and no link in the bar. The feature waits for the first text |
| One article | It stands in large, and nothing else. No year, no topic, no "More soon" |
| Two to nine | The latest in large, the others in a `List` for each year |
| Ten or more | The same, with the topics in `Segments` above. From five topics on, a `Select` |
| Over a hundred | The same list, with a `SearchField` that reads titles and sentences. Every title stays in the page: no numbered pages |
| An article without a photo | The words stand alone. Never a drawing or a photo of something else to fill the place. A blog with no photo at all looks finished |
| Articles without topics | No `Segments`, whatever their number. Do not invent topics: ask |

- An article that fits no topic has none: it shows under "Everything". No topic called "Other".
- A blog that is the whole site has its list at `/` and its articles at `/the-ridge`. The bar has the name and nothing else: no menu for a single link. The address to write to is at the foot.
- A topic is a subject, one word, with three articles or more. One topic for each article. Nobody reads a cloud of labels.
- The topic is in the address, `/walks?topic=gear`, and replaces it: the back button leaves the page. A topic shows all its articles in the list, the latest too, and nothing in large.
- An unknown topic in the address: `Placeholder kind="empty"` with a link to everything. Not the page not found.
- Each line has the title, one sentence and the day. The sentence says what is inside, it does not tease.
- The time to read is `minutes`: the number of words divided by 200, at least 1.
- The list is made on the server or at build time. If it loads in the browser, `List loading={6}`, and `Placeholder kind="error"` when it fails.

### An article

- `PageHeader size="lg"`, with the title, one sentence, then in `meta` who wrote it, the day and the time to read. One person writes the whole blog: the name is enough, once, in the article. The list does not repeat it.
- `Avatar` when several people write, or when the user gives a photo. One person without a photo: the name alone.
- **Updated** is written when the facts changed, with what changed: "Updated on 2 December: the spring runs again". A spelling mistake is not an update. The first day stays.
- A photo at the top only if it shows the subject. Without it, the text comes at once.
- `NextPage` at the end leads to one article: the one that goes on with the subject, or else the one before in time. In the oldest one, the latest. With a single article, `NextPage` leads out: "About", or the address to write to.
- `PageToc` from four titles on, only where there is room beside the text. Below four, that column stays empty, so that the text of every article starts at the same place.
- One shape for all the photos, the one most of them have: `ratio="3 / 2"` for a camera.
- Comments only if the user asks: `Comments`, after the text, before `NextPage`.
- No buttons to share, no counter of views, no window that asks for an email. A newsletter is one `TextField` for the email and one sentence with how often it comes, after the text, when the user has one.

### In two languages

An article that exists in both has `languages`, in the page and in `sitePages`. One that exists in a single language leaves `languages` out, and does not appear in the list of the other language. Its `NextPage` leads to an article of its own language. Never a list with titles in two languages. When a language has no article, its bar has no link to the blog.

## Release notes

Start from `releases.tsx`. The part is `Release`, in `@/ds/site`. One page holds every version, the latest first. Each version has its address: `/releases#v2-1-0`. The number is that link.

```tsx
<Release version="2.0.0" date="2026-06-03" text="Two files can become one."
  breaking={[{ title: 'Node 20 is no longer enough', text: 'Install Node 22 or later before you update.' }]}
  added={['`tamis join` adds the columns of one file to the lines of another.']}
  removed={['`tamis merge`, announced in 1.4. Use `tamis join`.']} />
```

**Write for the person who uses the tool.** Read each line and ask: does this person do something different tomorrow?

| Write | Not |
|---|---|
| "A day between quotes is read as a day" | "Fix regex in parser" |
| "Two files of 400,000 lines take 3 seconds, they took 9" | "Performance improvements" |
| "On Windows, `--out` writes in the folder where you are" | "Various bug fixes" |

- `text` is one sentence: what people can do now. A version that only repairs has none.
- `breaking` comes before the lists and has two parts: what stops working, and what to do. If you cannot write what to do, ask the user. The color of alert is for this alone.
- A `breaking` with a day that has not come yet stays easy to find: one sentence in the `text` of `PageHeader`, with a link to its version, until that day.
- `added` is new, and what `text` says is not written again there. `changed` worked in another way. `fixed` did not work. `removed` is gone, with what to use instead. An empty group does not show.
- One sentence for each line, seven lines at most in a group. The name of a command or an option goes between back quotes.
- **What deserves no line:** a new version of a package, code moved from one file to another, tests, a word corrected in the documentation, a fault that never left your computer. A version where nothing remains has one line, in `text`: "Nothing changes for you: some packages were updated."
- A security fault has its line in `fixed`: who was exposed, and from which version it is repaired.
- The number of a ticket and the names of people stay out, unless the user asks. A person outside the project who found a fault can be thanked in the line.
- Never write a line you cannot trace to a change. From a history of commits, read the change itself, then give the user the list of the lines you were not sure of.
- An app without numbers takes the month as `version`: "October 2026". Several changes on the same day are one version.
- A version whose day nobody knows has no `date`. Never an invented one.
- A version to come has no place here. No "Coming soon".
- From about thirty versions on, one page for each year: `/releases/2025`, with a `Link` at the end of the page.
- Beside the documentation, both have the same bar. The version of the tool is said in the text of the title, with the way to know one's own.

In the app itself, a new version is one line in the menu, "What is new", that opens this page. No window at start.

## The feed

A blog and release notes have a feed, linked at the foot of the page under the word "Feed". With Vite, `sitePages` writes it with the other files:

```ts
// vite.config.ts. POSTS and RELEASES sit in files that hold only data, so that this file can read them.
sitePages({ url: process.env.SITE_URL, feed: { title: 'Long way round', author: 'Robin Hale' }, pages: [
  { path: '/walks', lang: 'en', title: 'Walks, Long way round', description: 'Walks of several days, with what went wrong.' },
  ...POSTS.map((p) => ({ path: p.href, lang: 'en', title: p.title + ', Long way round', short: p.title, description: p.text, date: p.date })), // `title` as in the tab, `short` without the name of the site
  // Versions of a tool: in the feed, without a file of their own.
  ...RELEASES.map((r) => ({ path: `/releases#${releaseId(r.version)}`, lang: 'en', title: 'Tamis ' + r.version, description: r.text ?? r.fixed?.[0] ?? '', date: r.date })),
] })
```

- What has a `date` goes in the feed, the thirty latest. `updated` says when the content changed.
- The main language has `/feed.xml`, another one has `/fr/feed.xml`. In two languages, `title` takes both: `{ en: 'Long way round', fr: 'Le grand tour' }`.
- `sitemap.xml` comes with it, for search engines, with the translations of each page. Give its address in `public/robots.txt`: `Sitemap: https://example.com/sitemap.xml`.
- Without `url`, neither is written and the word "Feed" stays out of the foot of the page: tell the user to give it.
- `releaseId` comes from `@/ds/site`. In `vite.config.ts` the alias does not exist: write the path, `./src/ds/site/release-id.ts`.
- **Next.js:** keep the articles in a file without `'use client'`, or the server receives nothing from it. Then `app/sitemap.ts` for the first, and for the second a route, `app/feed.xml/route.ts`, that returns `feedXml(pages, { url, title, author, lang })` from `site-pages.ts` with the type `application/atom+xml`.

## Before you say it is done

- Open the page at the address of a version. It lands on it.
- Choose a topic, reload: it stays.
- Look at the blog with one article and with none of the photos.
- Every day in the page is written by `useFormat()`.
