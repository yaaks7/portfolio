import { border, swell, tail } from './border'
import type { EffectMatter } from './types'

const TAU = Math.PI * 2
/** Engraved lines. They never get thicker, they get closer and cross more often. */
const pen = (ctx: CanvasRenderingContext2D, color: number[], width = 0.75) => { ctx.strokeStyle = `rgb(${color.join()})`; ctx.lineWidth = width }

export const matter: EffectMatter = {
  ring: (ctx, { width, height, t, color, level, turn }) => {
    const S = Math.min(width, height), lines = 12 // the braid of the face, opened by the voice
    pen(ctx, color); ctx.beginPath()
    for (let n = 0; n < lines; n++) {
      const ph = (n / lines) * TAU
      for (let i = 0; i <= 280; i++) {
        const th = (i / 280) * TAU, wide = 0.03 + 0.085 * level * (0.6 + 0.4 * Math.sin(3 * th + t * 1.8))
        const r = S * (0.32 + wide * (0.9 * Math.cos(14 * th + ph + turn) * Math.cos(3 * th - t * 0.4) + 0.25 * Math.sin(7 * th + ph)))
        const x = width / 2 + r * Math.cos(th), y = height / 2 + r * Math.sin(th)
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
    }
    ctx.stroke()
  },
  edge: (ctx, { width, height, t, color, pad, radius, head, level, power }) => {
    const w = width - 2 * pad, h = height - 2 * pad, { length: len, at } = border(w, h, radius), waves = Math.round(len / 40)
    pen(ctx, color, 0.8); ctx.beginPath()
    for (let n = 0; n < 6; n++) for (let step = 0, last = Math.ceil(len / 2.5); step <= last; step++) {
      const s = (step / last) * len, [x, y, nx, ny] = at(step === last ? 0 : s)
      const v = power * (head === null ? (ny > 0.7 ? 0.08 + 1.1 * swell(x / w, level) : 0.08) : Math.min(1, tail(s, head, len)))
      const off = v * 9 * Math.cos((s / len) * waves * TAU + (n / 6) * TAU - t * 3)
      const px = pad + x + nx * off, py = pad + y + ny * off
      step ? ctx.lineTo(px, py) : ctx.moveTo(px, py)
    }
    ctx.stroke()
  },
  veil: (ctx, { width, height, t, color, bg, open }) => {
    // Bands of paper close like a blind, with a line engraved on each.
    const gap = 6, keep = gap * (1 - open)
    ctx.fillStyle = `rgb(${bg.join()})`
    for (let y = 0; y < height + gap; y += gap) ctx.fillRect(0, y - keep / 2, width, keep + (open ? 0 : 1))
    pen(ctx, color, Math.min(0.9, keep * 0.3)); ctx.beginPath()
    if (keep > 0.4) for (let y = 0; y < height + gap; y += gap) for (let x = 0; x <= width + 5; x += 5) {
      const v = y + 5 * Math.sin(x * 0.021 + t * 1.2 + y * 0.018) * Math.sin(x * 0.009 - t * 0.7 + y * 0.03)
      x ? ctx.lineTo(x, v) : ctx.moveTo(x, v)
    }
    ctx.stroke()
  },
  front: (ctx, { color, x, y, r, power }) => {
    pen(ctx, color, 0.9); ctx.globalAlpha = power; ctx.beginPath()
    const steps = 504, wide = Math.min(13, r * 0.14)
    for (let n = 0; n < 9; n++) for (let i = 0; i <= steps; i++) {
      const th = (i / steps) * TAU, ph = (n / 9) * TAU
      const a = r - wide + wide * (0.9 * Math.cos(36 * th + ph) * Math.cos(5 * th) + 0.25 * Math.sin(18 * th + ph))
      i ? ctx.lineTo(x + a * Math.cos(th), y + a * Math.sin(th)) : ctx.moveTo(x + a, y)
    }
    ctx.stroke()
  },
}
