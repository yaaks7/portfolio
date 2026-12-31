import { lens } from '../../lib/gl'
import type { Face } from './types'

export const layers = 3
const BLUR = [0.052, 0.024, 0.004]

/** One disc, drawn three times: far out of focus, nearly there, sharp. CSS shows the one that says what the agent is doing. With values, the edge is further and sharper where the value is higher. */
export const face: Face = (canvases, { color, at, data }) => canvases.forEach((ctx, k) => {
  const S = ctx.canvas.width, img = ctx.createImageData(S, S), px = img.data, on = lens()
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = (x + 0.5) / S - 0.5, v = (y + 0.5) / S - 0.5, r = Math.hypot(u, v)
    if (r > 0.5) continue
    const high = data ? at(Math.atan2(v, u) + Math.PI / 2) : 0
    const edge = data ? 0.27 + 0.16 * high : 0.36, soft = Math.max(0.7 / S, on * (data ? 0.004 + 0.05 * (1 - high) ** 1.4 : BLUR[k]))
    const z = (edge - r) / (soft * 1.4142), g = z * z, o = (y * S + x) * 4
    const cover = 0.5 + 0.5 * Math.sign(z) * Math.sqrt(1 - Math.exp((-g * (1.2732 + 0.14 * g)) / (1 + 0.14 * g)))
    px[o] = color[0]; px[o + 1] = color[1]; px[o + 2] = color[2]
    px[o + 3] = 255 * cover * Math.min(1, (0.5 - r) / 0.02)
  }
  ctx.putImageData(img, 0, 0)
})
