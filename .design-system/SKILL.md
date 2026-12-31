---
name: design-system
description: The personal design system for every interface of this user, with switchable styles (Limbe, Trame, Moire, Calque, Focale). Use it whenever you build, change or review anything people see in one of their projects - a page, an app screen, a dashboard, a form, a landing page, a component, a chart - and whenever they say "use the design system", "use Limbe", "use Trame", "use Moire", "use Calque" or "use Focale". It holds the rules, the components, complete screens to copy, and the install script.
---

# Design system

You are about to build an interface that already has its answers. **Look them up here, do not invent them.** Every rule exists so that two agents who never met make the same screen.

## Start here

1. **Is it installed?** Look for `.design-system/` at the root of the project. If it is missing, read [Install](#install).
2. **Which style?** The one the user names. Without a name: the `data-style` already on the `html` tag, or else `limbe`. Then read its page in `styles/`: [limbe](styles/limbe.md), [trame](styles/trame.md), [moire](styles/moire.md), [calque](styles/calque.md) or [focale](styles/focale.md). A project only holds the pages of its own styles.
3. **Which screen?** Open [patterns](reference/patterns.md), choose the closest one, copy its file. This decides the structure, the states and the phone version.
4. **Which components?** Search [the index](reference/index.md) for what you need. Open the page of a family for props and an example that compiles.
5. **Which type, color, space?** [Foundations](reference/foundations.md).
6. **Nothing fits?** [Uncovered cases](reference/uncovered-cases.md). Read it before you write a component.
7. **Check.** Run `node .design-system/scripts/check.mjs`, then look at the screen at 390 and 1440 pixels, in light and in dark. For a picture of the whole page, make the window as tall as the page: the option `fullPage` of Playwright sometimes fills the drawing of a chart with one flat color.

| File | Read it |
|---|---|
| [reference/principles.md](reference/principles.md) | When two rules seem to disagree, or to write the words of the screen |
| [reference/patterns.md](reference/patterns.md) | Before any new screen |
| [reference/listening.md](reference/listening.md) | For a podcast, music or a course in audio |
| [reference/course.md](reference/course.md) | For a course, lessons, exercises, cards to review |
| [reference/shop.md](reference/shop.md) | For a shop, a cart, an order, reviews |
| [reference/planning.md](reference/planning.md) | For tasks, a week, habits, with or without an assistant |
| [reference/site.md](reference/site.md) | For a portfolio, the page of a project or of a product, a contact page, a site in two languages |
| [reference/prices.md](reference/prices.md) | For plans and what they cost |
| [reference/news.md](reference/news.md) | For a blog, an article, release notes, a feed |
| [reference/docs.md](reference/docs.md) | For a documentation: a guide, a reference, its search |
| [reference/index.md](reference/index.md) | Before any component |
| [reference/foundations.md](reference/foundations.md) | Before you write a class |
| [reference/signature.md](reference/signature.md) | Before you use an effect, a face or a big figure |
| [reference/uncovered-cases.md](reference/uncovered-cases.md) | When nothing fits |
| [reference/tokens.md](reference/tokens.md) | To find the name of a value |

When two pages give a different order or place for the same thing, the page of the kind of app wins, such as planning, shop or site, then the page of the style, then patterns.

## The rules that cover most screens

1. **Take a component before you write markup.** `Button`, not `<button>`. `List`, not a stack of `div`. `DataTable`, not `<table>`.
2. **Every value is a token.** No hex color, no `text-[15px]`, no `rounded-lg`, no `shadow-md`, no `text-gray-500`, no `dark:`.
3. **One subject per screen.** Say in one sentence what the screen is for. That thing is the largest. Everything else is smaller and quieter.
4. **One primary button per screen or dialog.** It goes to what waits for the user. If nothing waits, to what they do most often. If nothing stands out, there is none. The others are `Button` without a variant. The send button of a message field does not count, nor the one inside a `Quiz`, a `Flashcards`, an `Exercise`, an `Approval` or a `Timer`. The yes in a `Cell tone="alert"` counts: while it waits, the action of the subject is an ordinary button.
5. **One `Frame` per screen, and only for figures and charts.** One row of it, the key figures, has `tone="strong"`. A short list or a table that explains them can sit in a `Cell`. A page that is only a list, a form, settings or text has no box. Never a box in a box.
6. **One staying effect per screen, or none.** Never on settings, forms, tables or long text. See [signature](reference/signature.md).
7. **`alert` means "you have something to do".** Late, broken, over the limit, waiting for an answer. Never to decorate, to sell, or to show a favorite. A screen where all is well has none.
8. **Every screen that loads has its loading, empty and error states.** `Skeleton`, `Placeholder kind="empty"`, `Placeholder kind="error"`.
9. **Write for the phone first.** 390 pixels, one column, targets of 44 pixels. `AppShell` moves the navigation by itself.
10. **Plain words.** "Save", "3 days late", "The file did not load". No slogan inside an app, no exclamation mark, no emoji.

## Correct and incorrect

A line of figures.

```tsx
// Correct
<Row cols="repeat(3, minmax(0, 1fr))" phone={2}>
  <Cell tone="strong"><Stat label="Paid this month" value={money(1240)} note="3 invoices left" /></Cell>
</Row>

// Incorrect: raw colors, own card, own size, a trend without a period, an icon as decoration
<div className="rounded-xl bg-zinc-900 p-6 shadow-lg">
  <TrendingUp className="text-green-500" />
  <p className="text-[32px] font-bold">$1,240</p><span className="text-green-400">↑ 12%</span>
</div>
```

A list with actions.

```tsx
// Correct
<List label="Invoices">
  <ListItem title="Studio rent" text="Due on Friday" aside={money(420)} href="/invoices/12" arrow />
</List>

// Incorrect: a card for each line, hover that lifts, everything in a frame
<Frame>{invoices.map((i) => <Card key={i.id} className="hover:-translate-y-1" title={i.name} />)}</Frame>
```

A settings screen.

```tsx
// Correct
<Section title="Notifications">
  <SettingList><Setting title="Daily summary" text="One email at 7:00."><Switch hideLabel label="Daily summary" checked={on} onChange={setOn} /></Setting></SettingList>
</Section>

// Incorrect: an effect on a screen people read line by line
<EdgeLight><Section title="Notifications">…</Section></EdgeLight>
```

A first screen of a site.

```tsx
// Correct: a fact about the product, then what to do. The drawing uses a real series.
<Scene values={tides}><h1 className="ds-title-1">Know the water before you cast off</h1>…</Scene>

// Incorrect: a label above the title, a slogan that fits any product, two effects, a gradient
<p className="uppercase tracking-widest">Introducing</p>
<h1 className="bg-gradient-to-r bg-clip-text">Supercharge your workflow</h1>
```

## Never

- A gradient, a glow, a blurred glass panel, a colored shadow, a see-through color, anything out of focus. The matter is the only effect and components draw it, also in Focale, where they blur a few shapes and never words.
- A small label in capitals above a title. A number in a circle as decoration. An icon in a colored tile.
- Three or four equal cards in a row to fill a section. Real things, such as courses or projects, can be cards.
- A colored bar on the left of a block.
- An animation on scroll, a counter that climbs, a card that lifts.
- Another font (formulas bring their own, in the module `math`), another icon set, another component library. If a project already has one, ask before mixing.
- Invented figures, reviews or logos of clients. Write a real sample or leave the place out.
- Two styles on one page. The style belongs to the `html` tag.

## Style and mode

```html
<html data-style="limbe" data-mode="dark">
```

- Without `data-mode`, the screen follows the system. To offer the choice, use `Segments` with Auto, Light, Dark: Auto removes the attribute. It goes with the settings or in the menu of the account. An app that has neither offers nothing and follows the system.
- Components never test the style. If you write `if (style === 'limbe')`, stop: what you want is a token or a component.
- Change the style by changing the attribute. Nothing else in the app moves.

## Imports

```tsx
import { AppShell, Button, Stat, money } from '@/ds'          // The base
import { LineChart } from '@/ds/charts'                       // A module
```

A module that is not in `src/ds` was not installed. Add it with the install script and `--add=`: never copy a component by hand, never rewrite it. When you cannot reach the script, give the command to the user and build that part with what is there. The packages of all modules may be in `package.json`: this says nothing about what is installed.

Do not edit the files in `src/ds`. A change there is lost for other projects. If a component is wrong or lacks something, say so to the user, and build beside it in the meantime.

## Install

The script is in the folder of this skill, inside the plugin or a copy of its repository. It is not in `.design-system`. From that folder, with the path of the project:

```bash
node scripts/install.mjs /path/to/project --style=limbe
```

It needs React 19 and Tailwind CSS 4. It copies the components to `src/ds`, the rules and the patterns to `.design-system`, adds the packages, writes a short block in `AGENTS.md`, then prints what is left to do for this project.

| Option | Effect |
|---|---|
| `--style=limbe,trame` | Styles to install, the first one is the default. `limbe` without it |
| `--add=code,editor` | Heavy modules, only when a screen needs them: `code`, `math`, `text`, `board`, `editor` |
| `--no-packages` | Does not run the package manager, only prints the command |
| `--dry` | Says what it would do and writes nothing |

The light modules come with every install: `charts`, `dates`, `agent`, `effects`, `organization`, `learning`, `media`, `social`, `shop`, `site`, `docs`. An app only sends the ones it imports.

### Update

When the user says "update the design system" in a project that has it, run the same script with the path of the project and no option. `.design-system/installed.json` remembers the styles and the modules. A new style does not come by itself: `--style=` gives the full list the project keeps, so `--style=limbe,calque` adds Calque to a project in Limbe, and `--style=calque` replaces Limbe. Then change `data-style` on the `html` tag. It never overwrites a file someone changed in the project: it lists it, and you tell the user. Then run `check.mjs`, and read what changed since their version in `CHANGELOG.md`, at the root of the [repository](https://github.com/yaaks7/switchable-design-system).

**Vite.** In `vite.config.ts`: `resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }`. In the `tsconfig` that holds `src`: `"paths": { "@/*": ["./src/*"] }`.

**Next.js.** The alias exists already. Put the provider in a file with `'use client'`.

The main CSS file:

```css
@import 'tailwindcss';
@import './ds/css/theme.css';
@import './ds/css/index.css';
@source not '../.design-system';
```

Remove what the starter of the framework brought: its fonts, its colors, its rules on `body`, `:root`, `h1`, `button`. They win over the design system. A project that already has its own pages: see [below](#a-project-that-already-has-pages). Tell the linter to ignore `src/ds/**` and `.design-system/**`: `ignorePatterns` in `.oxlintrc.json`, `globalIgnores` in `eslint.config.js`.

Around the app, once:

```tsx
import Link from 'next/link'
import { DesignSystem } from '@/ds'

<DesignSystem link={Link}>{children}</DesignSystem>
// React Router: link={({ href, ...p }) => <Link to={href} {...p} />}
// No router, a public site with real addresses: link={PathLink} from '@/ds'. See "Real addresses" in site.md
// No router, an app with its pages in the hash: link={HashLink} from '@/ds', and `current` stays '/runs'. See "When the page changes" in patterns.md
// Dates and numbers: locale is the language and the country of the people: "en-GB", "en-IE" for English with euros. "en-US" without it
// French interface: lang="fr"
```

Then `data-style` on the `html` tag. The title of the tab is the page, then the product: "Runs, Pacer". Replace the icon of the framework with the logo of the product, or with its first letter, in the `action` color on no background, drawn as a path. The letter does not have to come from the font: simple lines are enough. Delete the icons the starter left. An SVG file cannot read tokens: write there the two values of the style, light and dark, with `prefers-color-scheme`. It is the only file with raw colors. Now you can build.

### A project that already has pages

The old pages keep their look, the new ones take the design system, and you move them one by one. The order of the layers does it, in the main CSS file:

```css
@layer theme, base, before, components, utilities;
@import 'tailwindcss';
@import './old.css' layer(before);
@import './ds/css/theme.css';
@import 'tailwindcss/theme.css' layer(theme);
@import './ds/css/index.css';
@source not '../.design-system';
```

- `old.css` is the CSS of the project. In its layer it loses to the components.
- `<div className="ds-off">` goes around each old page: inside, the design system no longer takes the margins of titles and the look of buttons away.
- The line `tailwindcss/theme.css` brings back `text-gray-500`, `text-sm`, `rounded-xl` and the others, which `ds/css/theme.css` takes away. Only for old pages that use Tailwind: leave it out otherwise, and take it out with the last old page.
- Rules of `old.css` on `:root`, `body`, `#root` or on a bare tag reach the new pages where the design system says nothing: a width, `text-align: center`, a padding on every `code`. Put them under the same class: `#root { … }` becomes `.ds-off { … }`, `code { … }` becomes `.ds-off code { … }`. Variables can stay on `:root`.
- A CSS file that a component of the project imports by itself is outside the layers. Import it in `old.css` instead.
- The background behind everything comes from the style. An old page with another one says it on `.ds-off`, with `min-height: 100dvh`.
- One page is all old or all new. `check.mjs` takes a file or a folder: `node .design-system/scripts/check.mjs src/pages/runs.tsx`.
