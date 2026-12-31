import { border, swell, tail } from './border'
import type { EffectMatter } from './types'

const TAU = Math.PI * 2
/** Printing dots. A larger dot is a stronger value, nothing is ever half transparent. */
const dots = (ctx: CanvasRenderingContext2D, color: number[], draw: (dot: (x: number, y: number, r: number) => void) => void) => {
  ctx.fillStyle = `rgb(${color.join()})`; ctx.beginPath()
  draw((x, y, r) => { if (r > 0.35) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU) } })
  ctx.fill()
}

export const matter: EffectMatter = {
  ring: (ctx, { width, height, t, color, level, even, turn }) => dots(ctx, color, (dot) => {
    const S = Math.min(width, height), n = 60
    for (let k = -3; k <= 5; k++) for (let i = 0; i < n; i++) {
      const th = ((i + (k & 1) / 2) / n) * TAU, side = even + (1 - even) * (0.12 + 0.88 * (0.5 + 0.5 * Math.cos(th - turn)) ** 1.5)
      const bend = 0.6 * Math.sin(3 * th + t * 1.6) + 0.4 * Math.sin(5 * th - t * 2.3), at = k - (0.5 + level * 3.4 * (0.5 + 0.5 * bend))
      const r = S * (0.3 + k * 0.026)
      dot(width / 2 + Math.cos(th) * r, height / 2 + Math.sin(th) * r, S * 0.0145 * side * Math.exp(-((at / (1.3 + level)) ** 2)))
    }
  }),
  edge: (ctx, { width, height, t, color, pad, radius, head, level, power }) => dots(ctx, color, (dot) => {
    const w = width - 2 * pad, h = height - 2 * pad, { length: len, at } = border(w, h, radius), n = Math.round(len / 7), step = len / n
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
      const s = (i + (k & 1) / 2) * step, [x, y, nx, ny] = at(s)
      const v = head === null ? (ny > 0.7 ? 0.25 + swell(x / w, level) * (1 + 0.2 * Math.sin(i + t * 9)) : 0.25) : tail(s, head, len)
      dot(pad + x + nx * (k * 6 + 1), pad + y + ny * (k * 6 + 1), 2.9 * power * (v - k * 0.3))
    }
  }),
  veil: (ctx, { width, height, t, color, bg, open }) => {
    // Tiles of paper shrink to dots, then to nothing.
    const c = 11, cols = Math.ceil(width / c), rows = Math.ceil(height / c)
    dots(ctx, bg, () => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const k = Math.min(1, Math.max(0, 1.5 - open * 2.5 + (0.5 * j) / rows)); if (k > 0) ctx.rect((i + (1 - k) / 2) * c, (j + (1 - k) / 2) * c, c * k + 0.5, c * k + 0.5) } })
    dots(ctx, color, (dot) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const v = 0.5 + 0.25 * Math.sin(i * 0.21 + t * 1.3 + Math.sin(j * 0.17 + t)) + 0.25 * Math.sin(j * 0.26 - t * 1.1 + Math.sin(i * 0.13))
      dot((i + 0.5) * c, (j + 0.5) * c, c * 0.52 * v * Math.max(0, 1 - open * 1.5))
    } })
  },
  front: (ctx, { width, height, color, x, y, r, power }) => dots(ctx, color, (dot) => {
    const c = 12
    for (let j = 0; j * c < height + c; j++) for (let i = 0; i * c < width + c; i++) {
      const px = (i + (j & 1) / 2) * c, py = j * c, d = Math.hypot(px - x, py - y) - r
      dot(px, py, c * 0.62 * power * Math.exp(-((d / (d > 0 ? 16 : 46)) ** 2)))
    }
  }),
}
