import type { RGB } from '../../lib/use-look'

export type FaceInput = {
  size: number
  color: RGB
  /** Several inks, for a style that needs them. Empty for the others. */
  sheets: RGB[]
  dark: boolean
  /** It waits for the user, or it failed: `color` is the alert one. */
  alert: boolean
  /** 0 to 1 around the face, starting at the top, clockwise. Always at least 3 values. */
  at: (angle: number) => number
  /** True when `at` comes from real values. */
  data: boolean
  lobes: number
}
/** Draws on the canvases stacked under the eyes: one, or as many as `layers` says, three at most. Several can move on their own. */
export type Face = (layers: CanvasRenderingContext2D[], input: FaceInput) => void
