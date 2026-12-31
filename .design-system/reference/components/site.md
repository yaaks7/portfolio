<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Site

Public pages: a product in its frame, projects, one idea with what shows it.

`import { FeatureRow, NextPage } from '@/ds/site'`

## FeatureRow

One idea and what shows it, side by side. On a phone the words come first.

- Use it when: A public page: what a product does, a choice explained in a project. Two or three in a row, each with another `show` or `flip`.
- Not for: Inside an app. Six small ideas with an icon each: write a List, or keep the three that matter.

```tsx
<FeatureRow title="It works where the network stops" show={<Picture src="/harbour.jpg" alt="Boats at dawn" ratio="4 / 3" />}>
  <p>The next seven days are kept on your phone each time you open the page at the quay.</p>
</FeatureRow>
```

```tsx
<FeatureRow flip size="narrow" title="One hand is enough" show={<Showcase kind="phone" label="The two hours that suit a boat"><div className="p-6"><Stat label="Leave between" value="10 and 12" note="4.6 m over the bar" /></div></Showcase>}>
  <p>Everything people press sits at the bottom, and is large enough for wet fingers.</p>
</FeatureRow>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  | The idea itself, as a sentence: "It works where the network stops". |
| `href` | `string` |  | The whole row opens a page: the latest article, a project. The title is the link. No `action` then. |
| `show` | `ReactNode` |  | A `Showcase`, a `Picture`, a chart. Without it, the words stand alone: an article that has no photo. |
| `size` | `'wide' \| 'even' \| 'narrow'` | `'even'` | Room for `show`: wide is two thirds, even is half, narrow is one third, for a phone. |
| `flip` | `boolean` |  | Puts what is shown on the left. |
| `level` | `2 \| 3` | `2` |  |
| `action` | `ReactNode` |  | One `Link` or `ButtonLink` under the words. For a project, it opens its page: "See Parcel". |
| `children` | `ReactNode` |  | One or two paragraphs. |

## NextPage

The way on, at the end of a page people read to the end.

- Use it when: Last thing in a project or an article: the next one. The last page leads to the first one, or to the contact page.
- Not for: A list of related pages: use List. Pages with a number: use Pagination. The next lesson: LessonPage does it.

```tsx
<NextPage label="Next project" title="Ridge" text="Plans a walk of several days around water." href="/work/ridge" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | What it is: "Next project", "Read next". |
| `title` required | `string` |  |  |
| `text` | `string` |  |  |
| `href` required | `string` |  |  |

## PlanTable

What differs between plans, line by line. The names stay in view. On a phone, people choose a plan and read its column.

- Use it when: Under Plans, when plans differ by more than five lines, or when people compare figures: days, boats, gigabytes.
- Not for: Repeating the lines of Plans. Rows with the same value everywhere: say it once, in a sentence. Data people sort: use DataTable.

```tsx
<PlanTable label="What differs" plans={['One harbour', 'Every harbour', 'Club']} start={1} groups={[
  { title: 'Forecast', rows: [{ label: 'Days ahead', values: ['2', '7', '7'] }, { label: 'Wind against tide', about: 'A message when the sea gets rough.', values: [false, true, true] }] },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers, and by nobody else: the title of the section says it on the screen. |
| `plans` required | `string[]` |  | Names, in the order of Plans. |
| `groups` required | `PlanGroup[]` |  |  |
| `start` | `number` | `0` | The plan a phone shows first: its place in `plans`. |

## Plans

The offers of a product, side by side: for whom, how much, the button, and what each one adds.

- Use it when: A page of prices, or the price in the page of a product. Two to four plans, the cheapest first. Under it, PlanTable when they differ by more than five lines.
- Not for: A product people buy once in a shop: use Price. A free product: a sentence is enough. "Most popular" when no figure says it.

```tsx
<Plans label="Prices" currency="EUR" terms="VAT included. Stop when you want." plans={[
  { name: 'One harbour', who: 'You sail from one place.', price: 0, adds: ['Tide, wind and swell for two days'], action: <ButtonLink href="/start">Choose a harbour</ButtonLink> },
  { name: 'Every harbour', who: 'You go further along the coast.', price: { month: 3, year: 24 }, main: true, adds: ['Seven days ahead', 'A warning before the weather turns'], action: (period) => <ButtonLink href={`/start?pay=${period}`} variant="primary">Take every harbour</ButtonLink> },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers: "Prices". |
| `plans` required | `Plan[]` |  |  |
| `currency` required | `string` |  | EUR, USD, GBP… |
| `terms` | `ReactNode` |  | Said before any button: the taxes, and how to stop. |
| `start` | `Period` | `'month'` | The period people see first, when there are two. |
| `level` | `2 \| 3` | `2` | Level of the names: 2 right under the title of the page, 3 in a section. |

## Release

One version of a tool or an app: its number, its day, what it changes for the people who use it.

- Use it when: A page of release notes, the latest first, one under the other. Each one has its address: `/releases#v2-1-0`.
- Not for: What someone did in an app: use Timeline. An article about a new version: write it in the blog, and link it from here.

```tsx
<Release version="2.0.0" date="2026-06-03" text="Two files become one."
  breaking={[{ title: 'Node 20 is no longer enough', text: 'Install Node 22 or later before you update.' }]}
  added={['`tamis join` adds the columns of one file to another.']} fixed={['An empty line at the end is no longer a row.']} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `version` required | `string` |  | "2.1.0". For an app without numbers, the name of the month: "October". |
| `date` | `Day` |  | Leave it out when nobody knows it: an old version, "Before 1.2". |
| `text` | `ReactNode` |  | One sentence: what people can do now. Leave it out for a version that only repairs. |
| `breaking` | `{ title: ReactNode; text: ReactNode }[]` | `[]` | What stops working, right under the sentence, in the color of alert. `text` says what to do about it. |
| `added` | `ReactNode[]` | `[]` | One sentence for each. What stands between back quotes is shown as code. |
| `changed` | `ReactNode[]` | `[]` |  |
| `fixed` | `ReactNode[]` | `[]` |  |
| `removed` | `ReactNode[]` | `[]` |  |
| `level` | `2 \| 3` | `2` |  |
| `children` | `ReactNode` |  | A picture or a piece of code, when it says more than the sentence. |

## Showcase

A frame around a product, so that people see it at work: a window or a phone. It holds real components, or a capture.

- Use it when: A public page that shows an app: the first screen of a product, a project of a portfolio, a step explained. The frame belongs to the style, it copies no real device.
- Not for: Inside an app. A photo of a real thing: use Picture. A film: use VideoPlayer, or put it inside with `live`.

```tsx
<Showcase label="The tide page: high water at 12:24, and the hours to leave" title="Tideline">
  <div className="grid gap-6 p-8">
    <Stat label="High water" value="12:24" note="5.2 m" />
    <KeyValue items={[{ label: 'Wind', value: 'South west, 11 knots' }, { label: 'Swell', value: '0.6 m' }]} />
  </div>
</Showcase>
```

```tsx
<Showcase kind="phone" label="A walk on a phone, with its next stop">
  <div className="grid gap-5 p-6"><h3 className="ds-title-3">Two days on the ridge</h3><List label="Stops"><ListItem title="The last farm" text="Water, three litres each" /><ListItem title="First pass" text="1,340 m up" /></List></div>
</Showcase>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | What people see in it, for those who cannot. One sentence. |
| `kind` | `'window' \| 'phone'` | `'window'` |  |
| `title` | `string` |  | In the bar of a window: the name of the product or of the page. |
| `src` | `string` |  | A capture, when the product cannot be shown with its own components. Two times larger than its place, so that it stays sharp. |
| `width` | `number` |  | Width of the screen the content believes it has, in pixels: 1040 for a window, 390 for a phone. The whole is then made smaller to fit. |
| `ratio` | `string` |  | Width over height of the screen. What goes past the bottom is cut. Without it, a window is as tall as what it holds, and a phone is 9 / 18. |
| `live` | `boolean` |  | People can use what is inside. It keeps its real size, and the page must work without it. |
| `caption` | `string` |  | Under the frame. When the content is a sample, it says so: "Example, with invented figures." |
| `children` | `ReactNode` |  | Parts of the product, made with the components, with the space around them. In a phone they are laid out on the whole height: `mt-auto` puts the last one at the bottom. They follow the width of the frame, but `sm:` and `lg:` follow the window: do not use them here. |

## Terminal

What a command line tool shows, in a window.

- Use it when: A tool without a screen: its place in a portfolio, on the page of a product. A real session, cut to the lines that matter, ten at most.
- Not for: Code people read or copy: use CodeBlock. The result of an exercise: use RunResult.

```tsx
<Terminal title="sift" label="sift finds the test that fails one time out of ten" lines={[
  { text: 'sift tests/', as: 'command' }, { text: 'login      40 runs, 40 passed', as: 'quiet' }, { text: 'checkout   40 runs, 36 passed', as: 'mark' }, { text: 'search     40 runs, 40 passed', as: 'quiet' }, { text: 'checkout is not stable' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  | In the bar: the name of the tool. |
| `label` required | `string` |  | What the session shows, in one sentence. |
| `lines` required | `TerminalLine[]` |  | Forty letters a line at most, so that a phone shows them whole. |
| `lang` | `string` | `'en'` | The language of the tool, which is often not the one of the page. |
| `caption` | `string` |  | Under the window: "Example, with invented packages." |

## WorkGrid

Projects, large, in the order you want them seen. The first takes the whole width, the next ones go two by two with uneven sizes. One column on a phone.

- Use it when: Around WorkItem: the projects of a portfolio, the case studies of a studio. Three to seven of them.
- Not for: Many things of equal weight: use CardGrid. Things with a price: use ProductGrid. Articles: use List.

```tsx
<WorkGrid>
  <WorkItem href="/work/tideline" title="Tideline" text="Tells small boats when they can leave the harbour." note="2026, design and code" src="/harbour.jpg" alt="Boats at dawn" />
  <WorkItem href="/work/ridge" title="Ridge" text="Plans a walk of several days around water." note="2025, code" src="/hills.jpg" alt="Hills in the mist" />
  <WorkItem href="/work/pantry" title="Pantry" text="Knows what is left at home." note="2025, design">
    <Showcase kind="phone" label="The list of what is left"><div className="p-6"><List label="Left"><ListItem title="Rice" aside="400 g" /><ListItem title="Lentils" aside="1 kg" /><ListItem title="Olive oil" aside="Half" /></List></div></Showcase>
  </WorkItem>
</WorkGrid>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  | WorkItem, the best one first. |

## WorkItem

One project among others: what it looks like, its name, what it changed.

- Use it when: Inside WorkGrid.
- Not for: Alone, or in a CardGrid: use Card.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `href` | `string` |  | Its page, or the real thing. Leave it out for a project that is closed or that has no page, and say so in `note`: "2024, closed since". |
| `title` required | `string` |  |  |
| `text` required | `string` |  | What the project does for someone, in one sentence. Not its technology. |
| `note` | `ReactNode` |  | The year and your part: "2026, design and code". |
| `src` | `string` |  | A photo, for a project that exists in the world. |
| `alt` | `string` | `''` | What the photo shows. |
| `eager` | `boolean` |  | For a photo in the first screen. |
| `level` | `2 \| 3` | `3` | 2 when no title stands between the one of the page and the projects. |
| `children` | `ReactNode` |  | A `Showcase`, for a project that lives on a screen. It replaces the photo. |

## Types

What goes in the props above. Import them with `import type`.

### Period

`'month' | 'year'`

### TerminalLine

| Field | Type | What it is |
|---|---|---|
| `text` required | `string` |  |
| `as` | `'command' \| 'quiet' \| 'mark'` | command: what people type, with a $ before it. quiet: what they can skip. mark: the answer, one line. Its words say it too: "broke the build". |
