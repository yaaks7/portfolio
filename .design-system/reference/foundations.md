# Foundations

How to choose type, color, space and the rest. The values are in [tokens.md](tokens.md). Here is when to use which.

One rule covers everything below: **use a token or a component, never a value of your own.** If no token fits, take the closest one.

## Typography

| You write | Class | How many |
|---|---|---|
| The number or word the whole page is about | `ds-figure` | One per page, often none |
| Title of a landing page or an article | `ds-title-1` | One per page |
| Title of an app screen, or the main sentence of a panel | `ds-title-2` | One or two |
| Title of a section | `ds-title-3` | As many as sections |
| Title of a cell, a card, a chart, a group of fields | `ds-title-4`. `ds-title-3` when the title of the cell is a sentence that asks for a decision | As many as needed |
| Everything in an interface | `ds-body` (already the default) | |
| Text people read for more than a minute | `ds-reading`, or `RichText` | |
| Labels, dates, notes | `ds-small` | |
| Code, keys, identifiers | `ds-code`, or `CodeBlock` | |

- `PageHeader`, `Section` and the other components already carry the right class. Add a class only to text you write yourself.
- The heading level (`h1`, `h2`) follows the outline of the page. The class follows the table. They do not have to match.
- The display font is for big things. Never on a button or in a paragraph. The type classes choose it for you: do not set it by hand.
- To stress a word, use `font-medium` in the interface and `<strong>` in a text to read. Never color, capitals or italics.
- Long text stays under 62 characters per line: `max-w-measure`.
- Sentence case everywhere: "New task", not "New Task" or "NEW TASK".
- Numbers in a column align by themselves. The formats are below.
- No small label above a title. The title is enough.

## Numbers, dates, durations

In a component, `const { money, day } = useFormat()`: the language comes from `locale` on `DesignSystem`. Outside a component, the same functions take it as an option.

| You have | You write | It shows |
|---|---|---|
| A quantity | `number(1842.5, { digits: 1 })` | 1,842.5 |
| An amount | `money(84, { currency: 'EUR', digits: 0 })` | €84 |
| A share, from 0 to 1 | `percent(0.42, { digits: 0, signed: true })` | +42% |
| Minutes, and any time that is a goal or an estimate, even for a race | `duration(468)` | 7 h 48 |
| Seconds that count: a place in a sound, a pace, the measured time of a run or a race | `clock(1263)` | 21:03 |
| A day, `'2027-03-14'` | `day('2027-03-14', { day: 'numeric', month: 'long' })` | March 14 |
| A moment, `'2027-03-14T09:30'` | `time('2027-03-14T09:30')` | 9:30 AM |
| When a message or an event was, in a list | `when('2027-03-14T09:30')` | 9:30 AM, then Yesterday, Friday, Mar 14. A coming day too: Tomorrow, Friday. A list that mixes past and coming days shows the date instead, with `day`. With a sample, give its day second. A day without an hour works too |
| Something that just happened | `ago(date)` | 3 min. ago |

`when` starts with a capital: put it first in a line, or in `aside`. To count days: `today()`, `addDays(day, -7)`, `daysBetween(a, b)`. Outside a component: `formatDay`, `formatTime`, `formatWhen`, `timeAgo`. Days and moments travel as text, so a time zone never moves them. A unit the table does not have: write the number, a space that does not break (`\u00a0`), the unit. Write the unit in full when people may not know its short form: "144 beats per min". A pace: `${clock(292)} per km`, which gives `4:52 per km`, and `4:52` alone on the axis of a chart whose title says it. No decimal in a figure people glance at, one where they compare or open the detail. Lines that add up to a total show enough decimals for the total to be right.

## Color

Pick a color by what it means, never by how it looks.

| You show | Use |
|---|---|
| Text | `fg`. For what comes second, `muted` |
| Something people press | `action` for the main one, `edge` as a border for the others. `Button` does it |
| Good news, live data, what is current | `accent` |
| Bad news, a limit, an error, something late | `alert` |
| A background that must differ from the page | `surface` in the page, `raised` for what floats |
| A thin line | `line` between things, `edge` around things people press or type in |
| Series in a chart | `series-1` to `series-5`, in this order |

- `accent` and `alert` are rare. A screen where everything is fine has no `alert` at all.
- Color never speaks alone. Add a word, a sign or an icon: "3 left", "+2.4%".
- `faint` is only for disabled controls. People must be able to read everything else.
- No gradient, no colored shadow, no see-through panel. The signature matter is the only effect, and components draw it.
- Never write `dark:`. The tokens change with the mode.

```tsx
<p className="text-muted">Last opened on Monday</p>       // Correct
<p className="text-gray-500 dark:text-gray-400">…</p>     // Wrong: outside the tokens
<p style={{ color: '#A9BEFF' }}>Everything is fine</p>    // Wrong: a raw value, and no reason to add color
```

## Space

The step is 4 pixels. Tailwind numbers match the tokens: `gap-3` is 12 pixels.

| Between | Space |
|---|---|
| A title and its text | 4 to 8 pixels: `gap-1`, `gap-2` |
| Things of one group: buttons, chips | 8 to 12: `gap-2`, `gap-3` |
| Fields of a form, items of a stack | 20: `gap-5` |
| Groups in one panel | 24 to 32: `gap-6`, `gap-8` |
| Sections of a page | `Section` handles it |

- `Section` brings the space above it. Other blocks under a `PageHeader` or an `Opening` need no space of their own when they sit in a `Section`: put them in one, with or without a title.
- Use `grid gap-*` or `flex gap-*` on the parent. No margin on the children.
- Things that belong together sit closer than things that do not. When unsure, take the smaller space inside a group and the larger one between groups.
- `Cell`, `Card`, `Dialog` have their own padding. Do not add any.

## Layout and grid

| Screen | Build it with |
|---|---|
| An app | `AppShell`, then `PageHeader`, then the content |
| The home of a phone app | `AppShell` with `phoneBar={false}`, then `Opening` in place of `PageHeader`. Keep the bar when it holds something that is nowhere else on the home, such as the settings |
| A site, a page to read, a sign in, a form anyone can open | `SiteShell`, with `width` set to `page`, `reading` or `form` |
| A list where people open one thing after another | `ListDetail` inside `AppShell width="full" fill` |
| A screen where one action is always at hand on a phone | `AppShell` with `dock` |
| A dashboard | One `Frame` with `Row` and `Cell` |
| Settings, a form, a list | No frame. A column of 560 (`max-w-form`) to 820 pixels, with `Section` |
| The page of one thing: a product, a person, a project | `PageHeader`, then `Columns`: what people look at or go through on the left, what they decide with on the right. When the right part must come first on a phone, `sideFirst`. A thing known by its picture, such as a show: `picture` of `PageHeader` |
| A page to read | One column, `max-w-measure`. `PageToc` on the side from 1024 pixels |
| Two things used at the same time, such as a problem and its code | `SplitPane`. A lesson with a short exercise: `LessonPage` |

- Start from the closest file in [patterns](patterns.md): the structure, the states and the phone version are already right.
- The page is at most 1440 pixels wide. `AppShell` handles it.
- One `Frame` per screen. Never put a frame, a card or a cell inside another one.
- One `Row` of key figures per screen has `tone="strong"`, on every one of its cells. A chart with controls under it: `foot` of `Cell` keeps them aligned with the text.
- Rows of a frame can have uneven columns: give the widest one to what matters most. Four equal cells suit four small numbers and nothing else.
- Write for 390 pixels first. When the frame is under 860 pixels, a `Row` puts its cells one under the other. The navigation of `AppShell` changes at the same width. Give `phone={2}` to a row of small numbers.
- `className` on a component is for its place: grid, gap, width, order. Never for its look.
- What opens in a `Dialog` on a desktop stays a `Dialog` on a phone, in the middle of the screen. A `Drawer` comes from the bottom by itself.
- Two widths matter. At 860 pixels the navigation moves to the bottom and the rows fold: `useMedia(NARROW)`. Under 640 the screen is a phone: `useMedia(PHONE)`. Use the first one for what goes in `dock`. In a class, they are `min-[861px]:` and `min-[640px]:`. Most screens need neither.

## Corners

Four tokens: `control` for what people press, `field` for what they type in, `panel` for surfaces, `tag` for small labels. Each style decides if they are square or round. Components apply them. When you draw something yourself, use `rounded-control`, `rounded-field`, `rounded-panel` or `rounded-tag`. Never `rounded-lg` or `rounded-full`.

## Borders

- 1 pixel of `line` separates. A style may thicken it or replace it by a block: components do that, you do not. Around a thing people can press or type in, use `edge`, which is stronger.
- Try space first, then a line, then a background. Use one of the three, not two.
- Never a thick or colored line on one side of a block.

## Depth

There are three levels: the page, what is laid on it (`surface`), what floats above it (`raised` with `shadow-float`).

- Only things that float have a shadow: menus, dialogs, drawers, messages. Components apply it. A card or a cell has none.
- Order from bottom to top: `--ds-z-sticky`, then `menu` and `dialog` on the same level, where the last one opened is on top, then `toast` and `tip`. Components apply it. Never write a `z-index` of your own.

## Icons

- Only Lucide (`lucide-react`). Check its license entry in `THIRD_PARTY_LICENSES.md`, at the root of the repository of the design system, before you add another set.
- 18 pixels in a control, 16 next to small text, 24 alone. Components set the size: pass the icon and nothing else, `icon={<Plus />}`.
- An icon helps people find a word again. It does not replace it, except for close, search, menu, more, play and the tools of an editor. `IconButton` always asks for the word.
- No icon next to every title. No emoji. No icon in a colored circle.

## Images

- Use `Picture`: it keeps the place while loading and shows something when the file is missing.
- Real photos of the real thing: the product, the place, the person. No abstract 3D shapes, no stock photo of people smiling at a laptop.
- One ratio per list: `4 / 5` for clothes, prints and plants, `1 / 1` for objects of all shapes and for covers, `4 / 3` for the large picture of a page when the picture is not a square by itself. Say what the picture shows in `alt`. Leave `alt=""` when the text next to it already says it.
- A page that can live without its picture: leave it out. A title and good space are better than a decoration.
- A shop, a gallery, a profile whose photos do not exist yet: keep the place and leave out `src`. Every component shows the same calm block. Tell the user which photos are missing.

## Motion

Motion shows where something comes from or that something works. Nothing moves to decorate.

| What | Duration | Curve |
|---|---|---|
| Press | `press`, 90 ms | `out` |
| Color, hover, a switch | `fast`, 140 ms | `out` |
| A menu, a dialog, a panel | `base`, 220 ms | `out` |
| Something large that changes place | `slow`, 420 ms | `in-out` |

- Move `opacity` and `transform` only.
- No entrance animation on scroll, no numbers that count up, no hover that lifts a card.
- With reduced motion, components stop by themselves. For your own motion, write `motion-safe:`.

## The matter

Light in Limbe, dots in Trame, engraved lines in Moire, sheets of color in Calque, a lens in Focale. It is what makes a screen recognizable, so it stays rare. There are two kinds of uses, and they follow two different rules.

**It stays: one per screen.** Choose the subject of the screen:

- the chart the screen is about: `LineChart` with `signature`;
- the agent, when it is the subject: `AgentFace` from 200 pixels, or `VoiceRing` in a product where the agent has no face;
- the first screen of a site: `Scene`.

**It passes: one at a time.** It starts because something happens and stops with it:

- the agent works on a block for more than three seconds, or a dictation is on: `EdgeLight`. `Composer` already has it;
- an AI makes a picture: `ImageReveal`;
- a strong moment changes what a block shows: `ViewWave`.

A passing effect may appear on a screen that already has one that stays. Two passing effects never run together: with `EdgeLight` on a card, give `light={false}` to `Composer`.

Never on settings, tables, lists, long text or dialogs. In a form, only the message field to the agent has it. A screen without any effect is normal.

Correct: a lesson page without an effect around its text, then `ViewWave` when the lesson is finished. Incorrect: `EdgeLight` always on around a price, to make it stand out. Use the type scale or a `Badge` for that.

With reduced motion, the ring, the edge and the first screen are drawn once and stay still, and `ViewWave` becomes a short fade. Nothing to do in the app.
