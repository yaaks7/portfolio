import type { StyleName } from '../../lib/use-look'
import type { Matter, Reach, Roof, Spread } from './types'

// Loaded on demand: a page only downloads the matter of the style it shows. The installer keeps the lines you use.
export const matters: Partial<Record<StyleName, () => Promise<{ matter: Matter; spread?: Spread; roof?: Roof; reach?: Reach; follows?: boolean }>>> = {
  limbe: () => import('./limbe'),
  trame: () => import('./trame'),
  moire: () => import('./moire'),
  calque: () => import('./calque'),
  focale: () => import('./focale'),
}
