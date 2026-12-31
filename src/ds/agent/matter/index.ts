import type { StyleName } from '../../lib/use-look'
import type { Face } from './types'

// Same rule as charts/matter: only the style on screen is downloaded.
export const faces: Partial<Record<StyleName, () => Promise<{ face: Face; layers?: number }>>> = {
  limbe: () => import('./limbe'),
  trame: () => import('./trame'),
  moire: () => import('./moire'),
  calque: () => import('./calque'),
  focale: () => import('./focale'),
}
