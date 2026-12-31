import type { RGB } from '../../lib/use-look'

/** What every effect receives. Lengths are CSS pixels, `t` is in seconds, `sheets` holds several inks for a style that needs them. */
export type Base = { width: number; height: number; dpr: number; t: number; color: RGB; sheets: RGB[]; bg: RGB; dark: boolean; alert: boolean }
export type RingInput = Base & {
  /** Loudness, 0 to 1, already smoothed. */
  level: number
  /** 0: the light stays on one side. 1: it is the same all around. */
  even: number
  /** Where the light sits, in radians. */
  turn: number
}
export type EdgeInput = Base & {
  /** Room around the block, on each side. */
  pad: number
  radius: number
  /** Where the head of the light is, in pixels along the border from the top left corner. null when it follows a voice. */
  head: number | null
  level: number
  /** 0 to 1, for the start and the end. */
  power: number
}
export type VeilInput = Base & {
  /** 0: the matter covers the picture. 1: nothing is left of it. */
  open: number
}
export type FrontInput = Base & { x: number; y: number; r: number; power: number }

/** How one style draws the effects. The canvas is already cleared and scaled. */
export type EffectMatter = {
  ring: (ctx: CanvasRenderingContext2D, i: RingInput) => void
  edge: (ctx: CanvasRenderingContext2D, i: EdgeInput) => void
  veil: (ctx: CanvasRenderingContext2D, i: VeilInput) => void
  front: (ctx: CanvasRenderingContext2D, i: FrontInput) => void
}
