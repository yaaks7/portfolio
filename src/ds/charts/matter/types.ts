import type { RGB } from '../../lib/use-look'

/** What a style receives to draw its matter under a curve. All lengths are CSS pixels. */
export type MatterInput = {
  width: number
  height: number
  dpr: number
  /** y of the curve for each whole pixel from `x0`. */
  curve: Float32Array
  /** Slower averages of the same series, sampled the same way. */
  strands: Float32Array[]
  /** Recent high minus low, in pixels, sampled the same way. */
  swing: Float32Array
  x0: number
  /** y where the matter may stop, so that what is written under the curve stays clear. */
  floor: number
  color: RGB
  /** Several inks, for a style that needs them. Empty for the others. */
  sheets: RGB[]
  dark: boolean
  /** The chart shows bad news: `color` is the alert one. */
  alert: boolean
  /** chart: the drawing can be read. scene: the first screen of a site. */
  place: 'chart' | 'scene'
  /** recent: the newest data is the strongest. even: the whole curve has the same weight. */
  emphasis: 'recent' | 'even'
  /** Only for a matter that exports `follows`: the pixel of the curve someone points at. The chart draws again while it moves. */
  focus?: number
}
export type Matter = (ctx: CanvasRenderingContext2D, input: MatterInput) => void
/** Only for a matter that goes above and below the curve: how far, in pixels, for this much swing. The chart keeps the names of the points outside of it. */
export type Spread = (swing: number, height: number) => number
/** Only for a matter that is wider at one end of the curve: how far it goes above it, from the oldest value (0) to the newest (1). `height` is the one of the chart, or less on a narrow screen. The header and the names stay clear of it. */
export type Reach = (part: number, height: number) => number
/** Only for a matter that fills a space above the curve: the y of its top edge, for each whole pixel. The names of the points sit above it. */
export type Roof = (curve: Float32Array) => ArrayLike<number>
