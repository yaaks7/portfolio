import type { Face } from './types'

const TAU = Math.PI * 2
export const layers = 2

/** An engraved rosette. At rest, three braided rings. With values, one full shape whose lobes are the values. */
export const face: Face = (sheets, { size, color, at, data, lobes }) => {
  const half = size / 2
  /** One closed line. `r` is the distance to the center, as a share of the size. */
  const line = (ctx: CanvasRenderingContext2D, steps: number, r: (t: number) => number) => {
    for (let k = 0; k <= steps; k++) {
      const t = (k / steps) * TAU, d = size * r(t), x = half + d * Math.cos(t), y = half + d * Math.sin(t)
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
    }
  }
  /** Lines that cross each other around a circle. The width of the braid opens and closes three times. */
  const braid = (ctx: CanvasRenderingContext2D, lines: number, radius: number, wide: number, waves: number) => {
    for (let i = 0; i < lines; i++) {
      const ph = (i / lines) * TAU
      line(ctx, waves * 18, (t) => radius + wide * (0.9 * Math.cos(waves * t + ph) * Math.cos(3 * t) + 0.25 * Math.sin((waves / 2) * t + ph)))
    }
  }
  const [back, front = back] = sheets
  for (const ctx of sheets) { ctx.strokeStyle = `rgb(${color.join()})`; ctx.lineJoin = 'round'; ctx.beginPath() }

  if (size < 48) {
    // Beside a message, fine lines turn grey. Three thick ones still cross.
    for (const ctx of sheets) ctx.lineWidth = Math.max(0.9, size / 32)
    for (let i = 0; i < 3; i++) line(i ? front : back, 160, (t) => 0.385 + 0.075 * Math.cos(6 * t + (i / 3) * TAU))
  } else if (data) {
    const lines = Math.round(Math.min(34, Math.max(14, size / 7)))
    for (const ctx of sheets) ctx.lineWidth = Math.max(0.5, Math.min(0.8, size / 300))
    for (let i = 0; i < lines; i++) {
      const q = i / (lines - 1), ph = (i * TAU) / 3
      line(i % 2 ? front : back, 480, (t) => {
        const turn = t + Math.PI / 2, lobe = Math.cos(lobes * turn)
        return 0.19 + q * (0.175 + 0.098 * at(turn) * (0.5 + 0.5 * lobe) + 0.018 * lobe) + 0.012 * Math.cos(28 * t + ph)
      })
    }
  } else {
    const n = size < 80 ? 5 : size < 140 ? 7 : 10
    for (const ctx of sheets) ctx.lineWidth = Math.max(0.5, Math.min(0.75, size / 260))
    braid(back, n, 0.44, 0.03, size < 80 ? 16 : 24)
    braid(front, n, 0.36, 0.055, size < 80 ? 12 : 18)
    braid(back, n, 0.255, 0.045, size < 80 ? 8 : 12)
  }
  for (const ctx of new Set([back, front])) ctx.stroke()
  if (size >= 48) {
    back.lineWidth = Math.max(0.75, size / 220)
    back.beginPath(); back.arc(half, half, size * (data ? 0.178 : 0.2), 0, TAU); back.stroke()
  }
}
