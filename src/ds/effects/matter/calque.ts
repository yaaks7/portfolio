import type { RGB } from '../../lib/use-look'
import { border, swell } from './border'
import type { EffectMatter } from './types'

const TAU = Math.PI * 2
/** Lays the three sheets on each other. They darken where they meet by day, and light up at night. */
const lay = (ctx: CanvasRenderingContext2D, dark: boolean, sheets: RGB[], draw: (k: number) => void) => {
  ctx.save(); ctx.globalCompositeOperation = dark ? 'screen' : 'multiply'
  sheets.forEach((c, k) => { ctx.fillStyle = ctx.strokeStyle = `rgb(${c.join()})`; ctx.beginPath(); draw(k) })
  ctx.restore()
}
const clamp = (v: number) => Math.min(1, Math.max(0, v))

export const matter: EffectMatter = {
  // Three rings that lean out of each other. A louder voice pulls them apart.
  ring: (ctx, { width, height, t, sheets, dark, alert, level, even, turn }) => lay(ctx, dark, alert ? [sheets[0], sheets[0], sheets[2]] : sheets, (k) => {
    const S = Math.min(width, height), a = turn + (k / 3) * TAU, off = S * (0.018 + 0.05 * level) * (1 - 0.35 * even), wide = S * (0.042 + 0.03 * level)
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * TAU, r = S * (0.345 + (0.012 + 0.035 * level) * Math.sin((k + 2) * th + t * (1.3 + 0.4 * k)))
      ctx.lineTo(width / 2 + Math.cos(a) * off + r * Math.cos(th), height / 2 + Math.sin(a) * off + r * Math.sin(th))
    }
    ctx.closePath(); ctx.lineWidth = wide; ctx.stroke()
  }),
  // Three strips follow each other along the border and overlap at their ends.
  edge: (ctx, { width, height, t, sheets, dark, pad, radius, head, level, power }) => {
    const w = width - 2 * pad, h = height - 2 * pad, { length, at } = border(w, h, radius), wide = 5
    lay(ctx, dark, sheets, (k) => {
      if (head === null) {
        for (let x = radius; x <= w - radius; x += 3) { const v = 2 + 16 * swell(clamp(x / w + (k - 1) * 0.07), level) * (1 + 0.25 * Math.sin(x / 19 + t * (4 + k))); ctx.lineTo(pad + x, pad + h + v * power) }
        ctx.lineTo(pad + w - radius, pad + h); ctx.lineTo(pad + radius, pad + h); ctx.fill()
        return
      }
      const long = Math.min(length * 0.16, 260) * power, from = head - k * long * 0.62 - long
      for (let s = 0; s <= long; s += 3) { const [x, y, nx, ny] = at(from + s); ctx.lineTo(pad + x + nx * (wide / 2 + 1), pad + y + ny * (wide / 2 + 1)) }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = wide; if (long > 1) ctx.stroke()
    })
  },
  // Three sheets hide the picture. They drift while it is being made, then leave one after the other.
  veil: (ctx, { width, height, t, sheets, bg, dark, open }) => {
    const gone = (k: number) => { const v = clamp(open * 1.7 - k * 0.35); return v * v * (3 - 2 * v) }
    ctx.fillStyle = `rgb(${bg.join()})`; ctx.fillRect(0, height * gone(0), width, height)
    const R = Math.max(width, height) * 0.36
    lay(ctx, dark, sheets, (k) => {
      const a = t * 0.35 + (k / 3) * TAU, r = R * (0.92 + 0.08 * Math.sin(t * 0.8 + k * 2))
      ctx.arc(width / 2 + Math.cos(a) * R * 0.5, height / 2 + Math.sin(a) * R * 0.42 + gone(k) * (height + 2 * R), r, 0, TAU); ctx.fill()
    })
  },
  // Three circles leave from the same place, one behind the other.
  front: (ctx, { sheets, dark, x, y, r, power }) => lay(ctx, dark, sheets, (k) => {
    const wide = 74 * power, at = r - k * 46
    if (at <= 0 || wide < 1) return
    ctx.arc(x, y, at + wide / 2, 0, TAU); if (at > wide / 2) ctx.arc(x, y, at - wide / 2, 0, TAU, true)
    ctx.fill()
  }),
}
