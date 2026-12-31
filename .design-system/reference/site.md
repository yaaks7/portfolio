# A public site

A portfolio, the page of a project, the page of a product, a way to get in touch. The parts are in `@/ds/site`. Four files to start from: `portfolio.tsx`, `project.tsx`, `contact.tsx`, `landing.tsx`. Prices have [their own page](prices.md), and so have a [documentation](docs.md), a [blog and release notes](news.md).

## What people come for

A visitor gives a page a few seconds. It answers in the order of their questions, and stops when they are answered.

| Page | Order |
|---|---|
| Portfolio | Who and for whom, in one sentence. The projects, the best one first. A few lines about the person, with where, when and in which languages they work. How to write to them |
| A project | What it does and what it changed. The product itself. The problem, with the part, the time and the tools in a `KeyValue` beside it. Two or three choices, each with what shows it. What went wrong. The next project |
| A product | What it does for me. The product itself. Two or three ideas, each with what shows it. The price. The questions people ask before they pay. The button again |
| Contact | The address, to copy. A short form. When an answer comes |

- The first sentence says something nobody else could write. "I make tools for people who work outside" is one. "Creative developer" is not. When the user gave nothing to say it with, ask them, or write the plainest fact: "Robin Hale, web developer in Brest".
- Count the projects that have something to show: a screen, a photo, a terminal. **Three to six: `WorkGrid`.** One or two: each one is a `FeatureRow size="wide"` whose title is a sentence that starts with its name, with a `Link` to its page in `action`. Over six: the six best in `WorkGrid`.
- The others, with nothing to show or over six, go in a `List` under the title "Other projects": name, one sentence, year. No place is kept empty for them.
- A project that is closed says so in `note`, or in `aside` of the `List`, and has no `href`. The page of the project, if there is one, is its link.
- One sentence for each project: what it does for the people who use it. The tools go in its page.
- A project without enough to fill a page has none. Its `href` goes to the real thing, and its `text` says a little more. No real thing to open: no `href`.
- What nobody told you, the page does not say: the part, the time, the choices, what went wrong, when an answer comes. The page is shorter, and you give the user the list of what would make it better. Sentences you write in the name of someone are in that list too, to be approved.
- No page "About" while three paragraphs are enough: they sit on the first page. No blog without an article. No logo of clients, no opinion of clients, unless the user gave them.
- **Someone who looks for a job:** the CV is a link in the bar, "CV", and a second button beside "Write to me" at the end. The last title speaks to those who hire, not to clients. The `KeyValue` says the job, the place and from when.
- The last project leads to the contact page with `NextPage`, or to the first project when there are four or more.
- The bar has two to five links. The page of a project keeps the link of the projects as `current`.

## A photo or the product

- **A project that happens on a screen shows its screen.** `Showcase` with the components of this system, when the project was made with them or is not public yet. `Showcase src` with a capture when it has its own look: never redraw someone's product in another style.
- **A project that exists in the world shows a photo.** An object, a place, a person at work: `Picture`, or `src` of `WorkItem`.
- **Both exist.** In `WorkGrid`, the one that says fastest what the project is. In its page, the screen first, the photo later, where the text speaks of the place or of the people.
- **In the first screen of a page, one of the two,** never a photo behind the title, never a photo beside a `Showcase`.
- A window for what people use at a desk, a phone for what they use standing. Not both side by side.
- **A tool without a screen shows its terminal:** `Terminal`, in `WorkItem`, in `FeatureRow` or at the top of its page.
- What is in a `Showcase` is real: names, figures and dates that go together, no "Lorem", no "Project 1". When the user gave no capture and no session, a sample made with one chart or one `Terminal` can stand there. `caption` says it: "Example, with invented figures." It never pretends to be a screen of the product. `label` says what people see in it, with the figure that matters.
- A `Showcase` in `WorkGrid` is cut at the bottom on purpose. Put what matters at the top.
- A film: `VideoPlayer`, in the page of the project, never at the top of the first page.

**Nothing to show yet.** In this order: the screen that exists, even rough. A plain chart of real data, in a `Showcase`. A photo of the notebook. When there is none, the project goes in the `List`. A picture that the user is about to send: `WorkItem` without `src` keeps its place. Tell the user which picture is missing. Never a picture of something else.

**No figure to prove it.** Say what people do now that they did not do before. Never a round figure, never "faster" without "than what".

**No client.** Write why it was made and who uses it, even if it is one person.

## Two languages

- One address for each language: `/contact` and `/fr/contact`. The main language has no prefix. It is the one the user names first, or the one of the place where they work.
- The words of the addresses are the same in every language: `/work/ridge` and `/fr/work/ridge`. A site in a single language has addresses in that language, without accents: `/prix`. Names of projects are not translated.
- The page not found is in the language of its address and keeps `languages`. It is `Placeholder kind="empty" page` in `SiteShell width="form"`, without `current`. In a documentation it keeps the menu: [docs](docs.md).
- `languages` of `SiteShell` leads to **the same page** in the other language, not to its home. A page that is not translated leaves `languages` out.
- Two languages: the bar shows the name of the other one, written in that language. Three or more: they go in the menu and at the foot. Never a flag.
- No redirection from the language of the browser. A link that someone shared opens as it was shared.
- `<DesignSystem lang="fr" locale="fr-FR">` around the page, from its address. It has the words of the components in English and in French. `<html lang>`, the title of the tab and the description change too: the patterns do it in an effect, a page made by a server sends them.
- Next.js and React Router give the addresses. With Vite alone, the pages have real addresses all the same, not addresses in the hash: see below.
- Every page says where its translation is: `<link rel="alternate" hreflang="fr" href="https://…/fr/contact">`, one for each language, itself included.
- The words of both languages sit in one `COPY`, side by side, so that a sentence that is missing shows. Each is written for its readers: a translation word for word reads like one.
- French takes a fifth more room. Look at the longest titles at 390 pixels in both.
- Dates, amounts and numbers come from `useFormat()`, never from the text.
- In French, a no-break space goes inside « » and before ? ! : ;, so that a sign never starts a line alone.

### Real addresses, without a router

```tsx
// main.tsx
const { path } = usePath(), fr = path === '/fr' || path.startsWith('/fr/')
usePageChange(path)                                        // both from @/ds, once, in App
<DesignSystem lang={fr ? 'fr' : 'en'} locale={fr ? 'fr-FR' : 'en-GB'} link={PathLink}>…</DesignSystem>
goToPath('/fr/contact')                                    // from code
```

```ts
// vite.config.ts: one HTML file for each address, with its title, its description, its language and its image to share
import { sitePages } from './.design-system/scripts/site-pages.ts'
sitePages({ url: process.env.SITE_URL, pages: [
  { path: '/', lang: 'en', title: 'Robin Hale, design and code', description: 'Tools for people who work outside.', languages: { en: '/', fr: '/fr' }, image: '/share/home-en.jpg' },
  { path: '/404.html', lang: 'en', title: 'Page not found, Robin Hale', description: 'This page does not exist.' },
] })
```

Without `url`, the addresses that must be whole stay out: tell the user to give it. `vite preview` sends the first page for every address: open the files in `dist` to check the heads. With `url`, `sitemap.xml` comes too, and `feed.xml` when some pages have a `date`: see [the feed](news.md#the-feed).

## One effect

- One in the whole page, and it is at the top: `Scene`, or `LineChart signature` in the `Showcase` of a project. The page of a project has no `Scene`.
- `Scene low` when the projects come next: they show in the first screen on a computer, except in Trame, where the title takes it. Without `low`, for a product with buttons in its first screen.
- `values` holds a real series of twenty numbers or more, and the foot of the page says what it is. A developer has commits per week, a runner has distances, a photographer has photos per month. Nothing real: leave `values` out. One exception: the product itself draws a curve, such as a year of days. Then give the example series that the page shows further down, and the foot says that it is an example.
- The other charts are plain.
- Nothing moves when people scroll. No figure climbs, no line of logos slides, no letter arrives alone.

## Titles and space

- `h1` is `ds-title-1` in `Scene`, or `PageHeader size="lg"` on the other pages. There is one. Three lines at most on a computer: shorten it before you make it smaller.
- Sections are `ds-title-2`, with 80 pixels above on a phone and 128 on a computer, as in the patterns. Nothing sits above a title.
- Two `FeatureRow` in a row do not have the same `size` and `flip`. Three at most, then something else.
- Text keeps `max-w-measure`, even beside an empty place.
- One primary button in the page. In a portfolio it is the one that leads to the contact, at the end. In the page of a product it is in the first screen, and the same one comes back at the end and in the price. The same action with the same words counts once, wherever it stands.

## The form

- Three fields: name, email, message. Another one only when the answer depends on it.
- The address stands above, for people who prefer their own mail, with a `CopyButton`.
- Once it is sent, the page says it in place of the form, with when an answer comes. No `notify`.
- An email that is not one, and a field left empty, are said in the language of the page: `required` and `type="email"` are enough.
- When it fails, everything typed stays, and `failed` names the other way: the address.
- A form needs a server or a service that sends the message. When there is none, keep the address, leave the form out, and tell the user. When the user wants it all the same, the function that sends is in one file, it fails without a connection and with `?show=error`, and you say first thing in your answer that nothing leaves yet.

**A list to join before the opening.** Its own page, `/join`, in `SiteShell width="form"`, built like `sign-in.tsx`: a title, one sentence that says how many messages people get, one field. Every button of the site leads there with the same words. Once it is sent, the title says it, "You are on the list", with the address, the date of the opening and a way to change the address. The keyboard goes to that title. An address that is already there gets the same answer, so that nobody can find out who is on the list.

**The page about privacy.** `SiteShell width="reading"`, `PageHeader`, then one `Section` for each question: what is kept, where, for how long, who sees it, how to ask for it to be deleted. Write only what the user said, and give the user the list of what is missing.

## Weight and sharing

- Light and dark follow the system, without a choice on the page. The tab icon is the first letter of the name, or a sign the user has.
- A figure that grows, such as stars or users, has its date or gets rounded down: "more than 1,400". Say where it comes from only if you know.
- A photo is as wide as twice its place, 2,400 pixels at most, in WebP or AVIF, under 300 KB. Only the first one loads at once, with `eager`.
- Each page has its title, one sentence of description and an image to share, 1,200 by 630 pixels: a capture of the first screen without the bar, in the default style. The title of the tab is the page, then the name: "Tideline, Robin Hale".
- Before anyone scrolls, code, fonts and pictures stay under 600 KB once compressed. `portfolio.tsx` takes 440 to 560, depending on the style.
