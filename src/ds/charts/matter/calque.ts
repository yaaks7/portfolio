import type { RGB } from '../../lib/use-look'
import type { Matter, Roof } from './types'

/** A softer copy, for a drawing that nobody reads point by point. */
const soft = (ys: Float32Array, reach: number) => {
  let sum = 0, n = 0
  const at = (i: number) => ys[Math.min(ys.length - 1, Math.max(0, i))]
  for (let i = -reach; i <= reach; i++) { sum += at(i); n++ }
  return ys.map((_, i) => { const v = sum / n; sum += at(i + reach + 1) - at(i - reach); return v })
}

/** The highest value so far, where the back sheet stops. */
export const roof: Roof = (curve) => { let high = Infinity; return curve.map((y) => (high = Math.min(high, y))) }

/**
 * Sheets of clear color. One goes up to the highest value so far, the series lies on it: what shows between the two is the way down from the high.
 * Two sheets that meet make a third color, darker by day, lighter at night.
 */
export const matter: Matter = (ctx, { height, floor, curve, strands, x0, sheets, dark, emphasis, alert, place }) => {
  const [pink, back, blue] = sheets, len = curve.length, base = Math.min(height, floor)
  const sheet = (color: RGB, y: ArrayLike<number>) => {
    ctx.fillStyle = `rgb(${color.join()})`
    ctx.beginPath(); ctx.moveTo(x0, base)
    for (let i = 0; i < len; i++) ctx.lineTo(x0 + i, y[i])
    ctx.lineTo(x0 + len, y[len - 1]); ctx.lineTo(x0 + len, base); ctx.fill()
  }
  ctx.save(); ctx.globalCompositeOperation = dark ? 'screen' : 'multiply'
  if (place === 'scene') {
    // The series and two of its averages, one quick, one slow.
    const r = Math.max(4, Math.round(len / 90))
    sheet(back, soft(strands[3], r)); sheet(pink, soft(soft(curve, r), r)); sheet(blue, soft(strands[1], r))
  } else {
    if (emphasis === 'recent') sheet(back, roof(curve))
    sheet(alert ? pink : blue, curve)
  }
  ctx.restore()
}
