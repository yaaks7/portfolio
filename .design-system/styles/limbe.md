# Limbe

The default style. Night, hairlines, one moment of light. The limb is the bright edge of a star or a planet during an eclipse: a dark disc, and light only where it says something.

**In one sentence:** a calm page of thin type on black or paper white, with one zone of grainy light where the real subject is.

## What makes it Limbe

| Element | How it is |
|---|---|
| Corners | Square, everywhere. Only the agent, the radio, the avatar and the loader are round |
| Lines | One pixel. Small crosses where the lines of the frame meet |
| Light | A grain that follows a real curve and its moving averages, brighter at the most recent point. Blue |
| Display type | Libre Caslon Display, thin, large, never bold, from 26 pixels |
| Interface type | Instrument Sans at 15 pixels |
| Long text | Libre Caslon Text at 17 pixels, 62 characters per line |
| Code and figures in tables | JetBrains Mono for code. Figures keep the interface font |
| Action | Ivory on black, ink on paper. Never blue: blue is the light, not the button |
| Accent | Pale blue at night, deep blue by day: what is live, current, going well |
| Alert | Orange, only when the user has something to do |
| Agent | An eclipse with two eyes. Blue at rest, orange when it waits for an answer |

## Night and day

Both are finished. Night is for screens people stay in: a desk, an assistant, an app opened in the evening. Day is for reading and for work with a lot of text. Without a request, follow the system and set nothing.

By day the light becomes ink: the same grain, dark blue on paper. Do not look for a glow there.

## Composing a Limbe screen

- **Leave the black empty.** Space around the lit zone is what makes it shine. Do not fill it with cards.
- **The lit zone touches the frame.** `LineChart signature` goes in a `Cell pad={false}`, the full width of the frame, with the figure laid on its top left.
- **One size jump.** From 15 pixels to 38 or more. Sizes in the middle make a flat page.
- **Uneven columns.** `minmax(0,1.6fr) minmax(0,1fr)` rather than two equal halves, unless the two things have the same weight.
- **Text at the left**, except the sentence under a large face, which is centered with it.
- **A public site is almost empty.** The light is in the first screen, or in the one window of a project page, and nowhere else. A window has its four crosses, the projects have a hairline and no fill.

## Correct and incorrect

| Correct | Incorrect |
|---|---|
| A frame with a lit chart, then a row of four quiet figures | Four charts with light |
| An ivory primary button and an outlined one | A blue primary button |
| "18 days" in thin serif at 38 pixels | "18 days" in serif at 15 pixels, or in bold |
| An orange line because the train ticket goes up tonight | An orange badge that says "New" |
| A page of settings with lines and space only | The same page in a frame with crosses |
| A black page with a lot of empty space at the right | A second column added to fill it |

## Limits

- The light needs WebGL. Without it the plain curve stays, and the screen works.
- The display font has one weight. To stress a word in a title, change the sentence.
- The grain is made for a zone of 300 pixels or more. In a small card, use `Sparkline`.
