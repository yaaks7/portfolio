# Signature

What makes a screen recognizable in one second. It works because it is rare: most of the screen is type, lines and space.

## The four elements

| Element | Limbe | Trame | Moire | Calque | Focale | Component |
|---|---|---|---|---|---|---|
| The matter | Grainy light | Printing dots | Engraved lines | Sheets of color that cross | A lens: sharp now, out of focus before | `LineChart signature`, `Scene`, `AgentFace`, `VoiceRing`, `EdgeLight`, `ImageReveal`, `ViewWave` |
| The frame | A hairline with small crosses | Blocks, black on white and the reverse | A rounded panel with an engraved band | White space, no line | White panels without a line | `Frame`, `Row`, `Cell` |
| The big figure | A thin serif | Poster letters | A light serif, like the value of a note | Very large bold letters | Large calm letters | `Stat hero`, `ds-figure` |
| The face | An eclipse with two eyes | A ball of dots | A braided rosette | Three round sheets | A pale disc, more or less sharp | `AgentFace` |

You never draw them. You place the component, and the style draws. The page of the style in `styles/` says how each one behaves: in Trame, for example, a row of `strong` cells turns black and white around, and there is one per screen. In Moire, the button inside an alert turns copper. In Calque, a block that waits for an answer is a pink sheet. In Focale, only shapes go out of focus, never words.

## Which one for which screen

| The screen is about | Use |
|---|---|
| Something that changes with time | `LineChart signature`, with a `Stat hero` in its `header` |
| An assistant | `AgentFace` from 200 pixels, with one sentence under it |
| A voice | `Voice`, or `VoiceRing` when the assistant has no face |
| A product people discover | `Scene` with a real series of the product |
| One result: a score, a total, a delay | `Stat hero` alone, without an effect |
| A list, a form, settings, a text, a shop | Nothing. The type and the space are enough |

An effect that stays: one per screen. An effect that passes: one at a time, while something happens. The details are in [foundations](foundations.md#the-matter).

## Real data in the drawing

- `LineChart signature` draws the series in the matter of the style. In Limbe, the light around it is made of its real moving averages. In Calque, the sheet behind it is the highest value reached so far. In Focale, the date people point at becomes sharp. Give it 20 points or more. Under 20, use `SeriesChart` or `BarChart`.
- `Scene values={…}` takes a series that belongs to the product: tides for a boat app, sales for a shop, a heart rate for a sport app. If the product has none, leave `values` out. Never invent one and call it data.
- `AgentFace values={…}` lets a week of figures shape the face. Use it when the sentence under the face speaks about these figures. `labels={['Mon', 'Tue', …]}` writes what each one is around the face, from 160 pixels. Without room for them, say on screen what the shape shows.
- `AgentFace state` follows the agent: `idle`, `listening`, `thinking`, `speaking`, `attention`, `error`, `off`. `attention` only when it waits for an answer.

## Correct and incorrect

Correct: a health app opens on the face, one sentence, then plain bars. The bars are quiet because the face already leads.

Incorrect: the same screen with `LineChart signature` under the face. Two strong moments, no subject. Keep the face, use `SeriesChart`.

Correct: a page of orders with no effect at all, and one line in `alert` because an order is late.

Incorrect: `EdgeLight` around the cheapest plan. An effect says that something is happening. To mark a plan, write "Most people take this one" or put a `Badge`.

Incorrect: a drawing of your own that imitates the grain, the dots, the lines, the sheets or the lens: noise in SVG, a blurred circle, a pattern in CSS, two see-through colors. If a screen needs a drawing that no component gives, leave the screen without one.
