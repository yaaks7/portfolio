import type { Matter } from './types'

const PITCH = 7
/** Printing dots under the curve. They are largest right under it and shrink towards the base. */
export const matter: Matter = (ctx, { width, height: bottom, floor, curve, x0, color, emphasis }) => {
  // Dots are too strong to read on: they end where the words under the curve begin.
  const height = Math.min(bottom, floor), s = Math.SQRT1_2, reach = Math.ceil((width + height) / PITCH), len = curve.length
  const pow = emphasis === 'even' ? 0.3 : 1.5
  ctx.fillStyle = `rgb(${color.join()})`
  ctx.beginPath()
  for (let u = 0; u <= reach; u++) for (let v = -reach; v <= reach; v++) {
    const x = (u - v) * s * PITCH, y = (u + v) * s * PITCH
    if (x < x0 - PITCH || x > x0 + len + PITCH / 2 || y < 0 || y > height + (floor < bottom ? 0 : PITCH)) continue
    const i = Math.max(0, Math.min(len - 1, Math.round(x - x0))), top = curve[i], d = y - top
    if (d <= 0) continue
    const depth = Math.min(d / Math.max(height - top, 1), 1)
    const tone = (0.92 - 0.88 * depth ** 0.62) * (0.35 + 0.65 * (i / len) ** pow)
    if (tone < 0.012) continue
    const r = Math.sqrt(tone) * PITCH * 0.74
    ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832)
  }
  ctx.fill()
}
