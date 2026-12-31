# Uncovered cases

The system does not know everything. Here is how to stay inside it when it has no answer.

## Go down this list, stop at the first yes

1. **Does it exist under another name?** Search the [index](index.md) for what people do, not for what it is called: "one choice from a list", "what happened in order". A stepper is `Steps`, a snackbar is `notify`, a kanban is `Kanban`, a sheet is `Drawer`, a chip is `Badge` or `FilterBar`, a breadcrumb is `Breadcrumbs`.
2. **Can two components make it?** A price table is `Plans` with `PlanTable`. A file manager is `ListDetail` with `Tree`. A calendar of bookings is `WeekCalendar` with `Drawer`. An activity feed is `Timeline`. A wizard is `Steps` with `Form`.
3. **Is it a component with a detail missing?** Use it without the detail, and tell the user what is missing. Do not fork it.
4. **Is it new?** Build it with the recipe below, in the project, outside `src/ds`.

## Recipe for a new component

1. Take the closest component and read its file in `src/ds`. Yours should look like its cousin: same height, same border, same padding, same states.
2. Start from Base UI (`@base-ui/react`) for anything that opens, selects or moves with the keyboard. Never write a menu, a dialog or a combobox by hand. It is already installed.
3. Use the tokens only:

| Part | Classes |
|---|---|
| Something people press | `h-[var(--ds-size-control)] rounded-control border border-edge hover:bg-hover` |
| Something people type in | `rounded-field border border-edge bg-surface` |
| A surface | `rounded-panel border border-line bg-surface` |
| Something that floats | `rounded-panel border border-line bg-raised shadow-float` |
| Chosen | `bg-action text-on-action` when it is a button, `bg-hover` when it is a line |
| Focus | Nothing to write: the ring comes by itself. Never remove it |
| Off | `text-faint`, no change of opacity |

4. Give it its states: rest, hover, focus, pressed, chosen, disabled, loading, empty, error. Drop the ones that cannot happen.
5. Name it after what it does. Put it in `src/components`. The check script will point at a raw `<button>`: end that line with `// ds-ok, seat map`, with your own reason.
6. Try it with the keyboard only, at 390 pixels, in light and dark, then with another `data-style` if one is installed. If it looks foreign in the other style, a value is written by hand somewhere.
7. Tell the user: "The system had no X. I built one from Y. It could be added to the system."

Example, a seat map for a cinema: a grid of `button` with the size of `--ds-size-control`, `border-edge` when free, `bg-action text-on-action` when chosen, `bg-hover text-faint` and `disabled` when taken, a legend with the three words, and the price in a `KeyValue`. No color for the seats, no effect, no picture of a screen with a glow.

## Cases that come back

| Case | Answer |
|---|---|
| The user asks for something a rule forbids | Do what they ask, once, and say in one line which rule it leaves. Their word wins over this folder |
| A brand color for the product | Leave it out of the interface. It can live in the logo, given as `brand`. If the user insists, change `accent` in the tokens of the design system, not in the project |
| A logo | `brand` takes any node: an SVG in `currentColor`, 24 pixels high. Without a logo, write the name: it takes the display font |
| A picture is needed and there is none | See Images in [foundations](foundations.md): leave the place out, or keep it without `src` in a shop, a gallery or a profile. No stock photo, no drawn 3D shape |
| A map | The library of the provider, in a `Cell` with `pad={false}` or full width, with its grey theme. The controls on top are ours |
| A chart that does not exist here: a sankey, a radar, a map of a country | First ask if `BarChart` tells the same thing. If not, draw it in SVG inside `ChartFrame` from `@/ds/charts`, with the colors `var(--ds-series-1)` to `5` and labels in `ds-small`. It brings the title, the legend, the table and the states. From the same place, `useCursor` gives the arrow keys, and the panel named Tip the exact values, and `useSize` from `@/ds` the width |
| More than five series in a chart | Show the four that matter and group the others |
| A page that mixes a site and an app | `SiteShell` before the sign in, `AppShell` after |
| An admin with forty pages | `AppShell nav="side"` with `group` on the items, and `CommandPalette` |
| A game, a canvas, a video editor | The work area is free. Everything around it is the system: `Toolbar`, `SplitPane`, `Drawer` |
| An email, a PDF | No components there. Take the hex values of the light mode in [tokens](tokens.md), the reading font with Georgia behind it, one column of 560 pixels |
| A desktop app, with Electron or Tauri | The same library. Give `AppShell nav="side"`, keep the window draggable by its top bar, and set `data-style` in the page |
| A native phone app | The library does not run there. Take the tokens, the patterns and the words, and tell the user |
| A project without React or without Tailwind | Import `css/index.css` and write the same class names by hand: `ds-btn`, `ds-field`. Tell the user what is lost: the behavior of menus, dialogs and fields |
| A project that already has a design | Do not mix. Ask: move the whole app, or build only the new part apart |
| Right to left languages | Not tested. Say so before you start |

## What to tell the user at the end

Two or three lines: the pattern you started from, what you built outside the system and why, what you could not check. If you guessed something, name it. A guess that is said can become a rule.
