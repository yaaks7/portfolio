import type { StyleName } from '../../lib/use-look'
import type { EffectMatter } from './types'

// Same rule as charts/matter: only the style on screen is downloaded.
export const effects: Partial<Record<StyleName, () => Promise<{ matter: EffectMatter }>>> = {
  limbe: () => import('./limbe'),
  trame: () => import('./trame'),
  moire: () => import('./moire'),
  calque: () => import('./calque'),
  focale: () => import('./focale'),
}
