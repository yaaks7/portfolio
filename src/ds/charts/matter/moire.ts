import type { Matter, Spread } from './types'

/** Half of the width of the band, in pixels. It widens when the series swings more, up to a limit that keeps the lines readable. */
export const spread: Spread = (swing, height) => { const base = 6, most = Math.max(9, Math.min(22, height * 0.055)); return base + most * (1 - Math.exp((-0.5 * swing) / most)) }

/** 0: the lines move straight up and down. 1: across the curve, where they would pinch inside a bend. */
const LEAN = 0.5

/** Average of the pixels around each one. */
const smooth = (v: Float32Array, reach: number) => {
  const sum = new Float64Array(v.length + 1)
  v.forEach((y, i) => { sum[i + 1] = sum[i] + y })
  return v.map((_, i) => { const r = Math.min(reach, i, v.length - 1 - i); return (sum[i + r + 1] - sum[i - r]) / (2 * r + 1) })
}

/** Engraved lines that cross like on a banknote. They follow the curve like a ribbon: on a steep slope they lean with it, so that the drawing stays as open as on a flat part. A curve that goes up and down a lot gets a thinner ribbon, so that its shape stays readable. */
export const matter: Matter = (ctx, { width, height, curve, swing, x0, color }) => {
  const len = curve.length, small = width < 480, lines = small ? 12 : 18, soft = small ? 8 : 14
  const mid = smooth(smooth(curve, soft), soft), wide = smooth(swing, soft)
  let steep = 0
  for (let i = 1; i < len; i++) steep += Math.abs(mid[i] - mid[i - 1]) / len
  const thin = 1 / Math.hypot(1, steep), cycle = Math.max(small ? 30 : 44, spread(Infinity, height) * thin * 2.1)
  const at: [x: number, y: number, nx: number, ny: number, half: number, turn: number][] = []
  for (let i = 0, s = 0; i < len;) {
    const k = Math.min(Math.round(i), len - 1), a = Math.max(k - soft, 0), b = Math.min(k + soft, len - 1), slope = (mid[b] - mid[a]) / (b - a), h = Math.hypot(1, slope), lean = Math.hypot(1, slope * LEAN)
    at.push([x0 + i, mid[k], (-slope * LEAN) / lean, 1 / lean, spread(wide[k], height) * thin, (s / cycle) * 2 * Math.PI])
    i += 1.6 / h; s += 1.6
  }
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, len, height); ctx.clip()
  ctx.strokeStyle = `rgb(${color.join()})`
  ctx.lineWidth = 0.75
  ctx.beginPath()
  for (let n = 0; n < lines; n++) {
    const ph = (2 * Math.PI * n) / lines
    at.forEach(([x, y, nx, ny, half, turn], i) => {
      const off = half * Math.cos(turn + ph) * Math.cos(turn * (2 / 9) + ph * 2)
      i ? ctx.lineTo(x + nx * off, y + ny * off) : ctx.moveTo(x + nx * off, y + ny * off)
    })
  }
  ctx.stroke(); ctx.restore()
}
