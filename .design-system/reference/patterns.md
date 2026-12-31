# Patterns

Seventeen complete screens in the `patterns` folder. Three of them need a heavy module, `text`: `agent-chat.tsx`, `article.tsx` and `docs.tsx`. The files are here even when the module is not installed. **Copy the closest file, then change its data and its words.** Keep its parts, its states and its phone version: they are tested. The chart of a dashboard keeps the full width. Its height is 440, and 360 on a phone, so that what comes next shows above the bar. What the user asked for next comes right under it, before the row of figures. You may change the order of the blocks, remove one, or add one from another pattern, when the first thing the user asked for would otherwise be under the fold.

| You build | Start from | The idea to keep |
|---|---|---|
| Figures to follow: money, health, energy, a machine, a trading desk | `dashboard.tsx` | One chart carries the screen. A row of figures reads it, a table gives the detail, one cell asks for a decision |
| The home of an app with an assistant | `agent-home.tsx` | The face is the subject and says one thing. The charts around it stay plain |
| A screen people open on a phone, many times a day | `phone-home.tsx` | One subject, one sentence, a few lines, one action under the thumb |
| A conversation with an agent | `agent-chat.tsx` | The talk takes the window. The agent shows what it did and asks before it acts |
| Things people open one after another: mail, orders, tickets, clients, files | `list-detail.tsx` | The list never moves. On a phone, one of the two at a time |
| A form with more than about six questions: booking, sign up, a request | `step-form.tsx` | One subject per step, going back loses nothing, one last check before sending |
| Settings, an account, preferences | `settings.tsx` | No frame, no matter. Each control saves by itself and says so |
| Sign in, sign up, a forgotten password | `sign-in.tsx` | One narrow column. An error never says which of the two is wrong |
| A blog | `blog.tsx` | The latest one in large, the others by year. Topics from the tenth article on |
| An article, a guide, terms, a help page | `article.tsx` | One column of text, the titles on the side, one way to go on |
| The page of prices | `pricing.tsx` | What people pay and how to stop, before the button. The names of the plans stay in view |
| A documentation, from three pages | `docs.tsx` | The menu, one page, a search that reads every page |
| What changed between versions | `releases.tsx` | What stops working comes first, with what to do. Each version has its address |
| The public page of a product | `landing.tsx` | The product shows itself, with its own components, before anyone describes it |
| A portfolio | `portfolio.tsx` | One sentence, then the work. The first project shows in the first screen |
| One project, or the story of a product | `project.tsx` | What it changed comes first, what went wrong is there too |
| A way to get in touch | `contact.tsx` | The address first, then three fields. A failure loses nothing |

A product has no complete screen here: a list of them is `PageHeader`, `FilterBar` and `ProductGrid`. The page of one is `PageHeader`, then `Columns` with `ProductGallery` on the left and, in `side`, in this order: `Price`, the main button, two or three sentences, `KeyValue`, then who sells it, a `ListItem` with an `Avatar`. A longer text comes in a `Section` after `Columns`, so that a phone shows the price first. Everything else about buying is in [shop](shop.md). What people own is a `ProductGrid` too, when they know it by its picture. A podcast, music or a course in audio has its own page, [listening](listening.md), which describes its screens in words. A course, its lessons and its reviews are in [course](course.md). Tasks, a week and habits are in [planning](planning.md). A documentation is in [docs](docs.md), prices are in [prices](prices.md), a blog and release notes in [news](news.md). Everything about a public site, its pictures and its languages is in [site](site.md).

## List, table or cards

- People open one after another, or read a title and a detail: `List`, in a `ListDetail` when they come back to it often. This one wins when the user says "a list where I can open one", even if each line has several values.
- People compare or sort three values or more: `DataTable`. A click on a line opens a `Drawer`.
- People recognize them by their picture: `CardGrid`, or `ProductGrid` when they have a price. Results of a search follow the same rule. For covers, `min={200}` and `phone={2}`.
- People narrow it down: `SearchField` and `FilterBar` above. Up to three filters, a `Select` for each. From four, one `Button` that opens a `Drawer`, whose footer says "Show 12 objects". A choice applies at once, the button only closes the drawer. The way to sort is a `Select` in `order`. Filters stay in the address, so that a reload keeps them, those of a `ListDetail` too. They replace the current address: the back button leaves the page, it does not undo a filter. The total is in `count`, and `FilterBar` may hold only that during a search: the text of `PageHeader` says something else, or nothing. Buttons in `FilterBar` have the normal size. On a computer, `SearchField` takes `max-w-form`.
- More than four choices do not fit in `Segments` at the top of a `ListDetail`: group them under a word people know, or use a `Select`. A total above a filtered list counts what is shown. When a filter hides the open one, it stays open.
- The one thing of today, such as a session or an appointment: a `Stat` with words in `value`, such as "Tempo, 12 km", then its steps in a `List`. In a frame, they are two cells of the same `Row`, side by side, of equal width, both with `className="grid content-center"`. The list of steps has a `label` and no title on screen. Without steps, the `Stat` takes the row. On a day without anything, it says so, "Rest day", with the next one in `note`.
- The title of a list: `Section title` when it is a subject of its own, such as "New". `title` of `List` for the groups inside such a subject, or in a `Cell`.
- A long list cut by day, by week, by letter: one `List` with a `title` for each group.
- A line opens its page or its detail with `href` when that has an address, with `onClick` when it opens a `Drawer`. A `Drawer` with an address of its own: `onClick` that calls `goTo('/tasks?open=12')`.
- In a detail, `KeyValue` comes first, then the chart, then the rest in a `Section`. When the user asks to see the chart, the figure that matters, the chart, then `KeyValue`. A `Section` brings its own space: it comes after the `grid`, not in it. A chart has its own title: no `Section title` around it. `grid gap-8` separates it from `KeyValue`, and its height is 280.
- In a group for one week, the lines say the day of the week: `day(d, { weekday: 'long' })`, not `when`.

## What needs a decision, in a frame

One `Cell tone="alert"`. It is the last cell of the first row that comes after the key figures, one third of the width, beside a chart or a table. On a phone it comes after this chart or table, if one block alone stands before it. With more, put it right under the key figures, with `useMedia(NARROW)`, which is the width where a `Row` becomes one column: people must not scroll to the end to find what waits. The sentence under the title of the page says it too, in plain text without a link: "On track. One missed run to move." The two are separate facts: "on track" only speaks of the goal. When nothing waits, its neighbor takes the row. When several things wait, the block shows the oldest and the sentence counts them. For something missed, the first button offers the next free place in the same week, the second leaves it out. Without a free place, only the second.

## One week, then the next

The week has its address, `/week/2027-01-11`, the Monday. Two `IconButton` in a `ButtonGroup`, in `actions` of `PageHeader`: "The week before", "The week after", disabled when there is none. The same goes for a day or a month. A choice of period above figures changes all the figures under it, and the words that name them.

## Which chart

- One value that changes with time: `LineChart`. Its `goal` draws the value to reach. `lowIsBetter` when less is good, such as a pace or a delay: up is always good news.
- What is done against what was planned: `BarChart` with `parts={['Done', { name: 'Still to do', tone: 'quiet' }]}`.
- The bar of the current week or month: `now`, with the exact text of its `label`. A plan stops at the current one: the coming weeks are not drawn.
- What was missed in the past stays out of the bars, unless the user can still do something about it, which is true until the week or the month is over: then `{ name: 'Missed', tone: 'alert' }`, added to `parts` only when there is one. How the past compares with the plan goes in a key figure: "Last 4 weeks, 211 km, 95% of the plan".
- Dates under the curve: `xTicks={4}`, and 2 on a phone with `useMedia(PHONE)`. None when the title or the buttons under the chart already say "30 days". The chart takes points at equal distances: they are rarely round dates, and that is fine.
- To answer "am I on track", draw what is expected at the end, as it was estimated day after day, with the goal. Not what was done so far, and no line that guesses the future. With a `goal`, no `marks`. Behind the goal, `note` says it in words, without a color: `alert` waits for a decision.
- Two to five things on the same scale: `SeriesChart`.
- A trade: `CandleChart` with `marks` for the entry and the exit, and `levels` for the stop and the target.
- Gains and losses by day: `BarChart` with values under zero. The bar goes down, its color does not change.

## Where the actions go

- Creating something, from any page: an ordinary `Button` in `actions` of `AppShell`. It stays there on a phone: the bottom bar only holds pages. On the page of that kind of thing, a primary one in `actions` of `PageHeader` replaces it. In `PageHeader`, the primary one comes last. On a phone, they go under the title by themselves. On an empty screen, the one in the `Placeholder` replaces both. In the form that creates it, there is none.
- The main action of one thing: in `side` of `Columns`. On a phone, in `dock` if it is the reason to open the page, and then no longer in `side`: `useMedia(NARROW)`.
- Several actions on a thing that is theirs: two ordinary buttons at most, the others in a `Menu`.
- An action about the person in a conversation: `head` of `ListDetail`, or `tools` of `MessageField`.
- Something to answer inside a list or a conversation: the buttons sit with it, the first one primary, and a `Badge tone="alert"` says what waits.
- A form in steps: in `SiteShell` when anyone can open it from outside, in `AppShell width="reading"` when it starts inside the app. After the last step, open what was created and say it with `notify`. When there is nothing to open, a page confirms it, as in the pattern.
- Leaving a planned thing out, such as "Skip this run", removes it from the plan and its totals. `notify` offers to undo it.
- An action that failed, then works: give both messages of `notify` the same `id`, so that the second replaces the first. When it is a form that failed, `failed` of `Form` says it, in the form, in a drawer or a dialog too, and there is no `notify`.
- A link to a part of the same page, such as the reviews: `id` on the `Section` and `href="#reviews"`. It works with `useHashPage` too.
- A dialog that asks for one or two values: a `Form id="price"` inside, and `<Button type="submit" form="price" variant="primary">` in `footer`. The Enter key then works.

## When the page changes

A new page: `scrollTo(0, 0)`, then `toMain()`, which moves the focus and not the scroll, so that a screen reader and the keyboard follow. Not on the first page. After an action on the same page, `toMain()` alone. When people go back to a list, put it back where it was. Next.js and React Router do most of it. Without a router, a public site has real addresses with `usePath`, `goToPath` and `PathLink`: see [site.md](site.md). In an app, `usePageChange(path)` in App does all of it, and `HashLink`, `useHashPage` and `goTo` keep the pages in the hash. All four come from `@/ds`:

```tsx
const { path, query } = useHashPage()                      // #/runs/12?kind=long gives "/runs/12", and query.get('kind') is "long"
usePageChange(path.startsWith('/runs') ? '/runs' : path)   // once, in App. A ListDetail keeps one name, that of its list
goTo('/runs/12')                                           // a new step for the back button
goTo('/runs?kind=long', { replace: true })                 // a filter or a search: no new step, and neither the scroll nor the focus moves
```

`ListDetail` moves the focus by itself: no `toMain()` there. The page of one thing has no entry in the navigation: give `current` the address of the list it comes from, always the same one, the page where people look for such things. An address that leads to nothing has no `current`, except in a `ListDetail`: its list is still there, so it stays current. The title of the tab for one thing is its name, then the product: "Long run, 14 March, Pacer". `AppShell` goes inside each screen, as in the patterns, because `width` and `fill` differ.

## Without a server yet

Put the sample in one file, `src/data.ts`, and give it the shape of the real answer. The day of the sample is fixed in it, once, with `setToday('2027-01-12')` from `@/ds`: every component and every date function then takes it for today. Read `?show=loading`, `empty` or `error` in that file, so that anyone can look at each state. `empty` is a new account. A list with nothing in it, for someone who has the rest, is `nothing`. It goes before the `#` when pages are in the hash. With `error`, "Try again" works: it asks again with a value that says so. The answer takes half a second, so that the loading state shows. What people change stays in memory and a reload brings the sample back, except the places of [listening](listening.md), the notes of a [course](course.md) and the cart of a [shop](shop.md), kept in `localStorage`. Do not count the calls, React runs effects twice in development. An action, such as sending, fails when `navigator.onLine` is false: every action that a server would have to know, "Follow" too. `notify` says it with `tone="alert"`.

## How to adapt one

1. Copy the file where the project keeps its screens, or in `src/screens`, and rename the component. The patterns take `money` and `number` straight from `@/ds`, which writes US English. When `locale` is something else, take them from `useFormat()`.
2. Replace the sample at the bottom of the file with real data, or with the file described above when several screens share it. Keep the props for loading and error.
   Parts that several screens share, such as the shell with its pages, go in `src/components`. Without a name for the product, take one short word and tell the user that it is a placeholder.
3. Remove what the product does not have, such as the `AccountMenu` of an app without accounts. An empty column is better removed than filled with invented figures.
4. Rewrite every word for the product: titles, buttons, empty states. The words of the sample are not a template.
5. Look at it at 390 and 1440 pixels, then in light and dark.

## A screen that mixes two patterns

Choose by what people do most on it, and take only one piece from the other. A client file with a chart is `list-detail` with a `LineChart` in its detail, not a dashboard with a list on its side.

## The four states

Every screen that loads something has them, and every pattern shows how.

| State | What people see |
|---|---|
| Loading | The frame of the screen at once, `Skeleton` where data will come. No spinner in the middle of a page |
| Empty | What will be here, and the button that adds the first one. `Placeholder kind="empty"`. If nothing can be added from the app, no button: say when it fills, and what makes it fill. With `list-detail.tsx`, the page then has a `PageHeader`, whose title is larger than the one of the panel: this is right |
| Error | What failed in plain words, what to do, a button to try again. What still works stays usable |
| Ready | The screen |

- While it loads, the title is there and `text` of `PageHeader` or `Opening` holds a `Skeleton`. `List` and `CardGrid` have `loading`. When the title is the name of the thing, use its kind until it comes: "Invoice". A `ListDetail` opened at the address of one thing shows a `Skeleton` in its detail, not "Choose an invoice". A `Stat` without `value` keeps its place by itself.
- A block that only shows when something needs an answer is absent while loading. Its neighbor takes the room, and that is fine: give it something to fill it, such as the list of the week, only if that list is not already on the screen.
- A block whose presence is not known yet, such as today's session on a day that may be a rest day: show its place while loading.
- One source for the whole screen failed: one `Placeholder` in place of the content, under the title. The navigation stays. A screen that starts with an `Opening` shows a `PageHeader` instead when it failed, with `phoneBar` back. One block failed: only that block says so, with its own `error`. "Try again" has the normal size in a page or a detail, `size="sm"` in a cell.
- A new account: keep the blocks that already have something to say, remove the others, and put one `Placeholder` with the first thing to do where the main chart will be. A plan that has no result yet keeps the thing of today, and the sentence under the title counts the days. No row of zeros: a row where most figures would be zero goes away whole. In the zone of the chart, the `Placeholder` takes the height it needs.
- What is open has its own address, so that "back" and a shared link work. A `Drawer` or a `Dialog` that only changes one value has none. When the address leads to nothing, a `Placeholder kind="empty"` says it in the place of the detail. When it is a whole page, `Placeholder page` inside the shell.
- When an action makes its own block disappear, confirm it with `notify`, with `action` to undo it, and call `toMain()` so that the keyboard does not get lost. The button of a `Placeholder` does it alone. When the answer has already gone to someone, there is no undo and no message: the block says what was answered.

A search without result is not an empty state: say so and offer to clear the search.

## On a phone

- `AppShell` moves the pages to the bottom, two to five. Nothing else to do.
- One column. A `Row` of small figures takes `phone={2}`.
- The main action goes in `dock` when people use it on every visit. A dock holds one thing. When it holds the player, the main action stays in the page.
- A message of `notify` goes above the dock by itself. Use it when the result is not on screen, or to offer "Undo".
- A table keeps its main columns and folds the others under the name. `DataTable` does it when columns have `main`.
- Never hide a feature on a phone. Move it: a side panel becomes a `Drawer`, a row of tools becomes a `Menu`.

## Correct and incorrect

Correct, a dashboard for a shop:

```tsx
<Frame>
  <Cell pad={false}><LineChart signature label="Sales, last 30 days" data={sales} header={<Stat hero label="Sold today" value={money(1240)} />} /></Cell>
  <Row cols="repeat(3, minmax(0, 1fr))">…three figures that explain the first one…</Row>
  <Row cols="minmax(0,2fr) minmax(0,1fr)"><Cell>…orders to send…</Cell><Cell tone="alert">…what is late…</Cell></Row>
</Frame>
```

Incorrect, the same data:

```tsx
<div className="grid grid-cols-4 gap-4">            // Four equal cards: nothing is more important than the rest
  <Card title="Revenue" text="↑ 12%" />             // An arrow and a percent with no figure and no period
  <Card title="Orders" text="..." />
</div>
<div className="grid grid-cols-2 gap-4">
  <Card title="Chart"><LineChart signature … /></Card>   // A chart in a card in a grid, two signatures
  <Card title="Chart"><LineChart signature … /></Card>
</div>
```
