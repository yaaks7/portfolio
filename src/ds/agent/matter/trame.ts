import type { Face } from './types'

/** A ball made of printing dots. With values, its outline swells where the value is higher. */
export const face: Face = ([ctx], { size, color, dark, at, data }) => {
  const pitch = Math.max(2.4, Math.min(3.4, size / 16), size / 32), s = Math.SQRT1_2, n = Math.ceil(size / pitch) + 1, half = size / 2
  ctx.fillStyle = `rgb(${color.join()})`
  ctx.beginPath()
  for (let u = -n; u <= n; u++) for (let v = -n; v <= n; v++) {
    const x = (u - v) * s * pitch, y = (u + v) * s * pitch, a = x / half, b = y / half
    const edge = data ? 0.56 + 0.4 * at(Math.atan2(b, a) + Math.PI / 2) : 0.9
    if (Math.hypot(a, b) > edge) continue
    const lightness = Math.min(1, Math.max(0, 0.15 + 0.85 * (a * 0.75 + b * 0.55 + 0.55)))
    const tone = dark ? 1 - (1 - lightness) * 0.92 : 1 - lightness * 0.96
    const r = Math.sqrt(Math.max(tone, 0.02)) * pitch * 0.74
    ctx.moveTo(half + x + r, half + y); ctx.arc(half + x, half + y, r, 0, 6.2832)
  }
  ctx.fill()
}
