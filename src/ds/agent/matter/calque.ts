import type { Face } from './types'

const TAU = Math.PI * 2
export const layers = 3

/** Three sheets, one per canvas, so that each one can move. The eyes sit where all of them meet. When it asks for something, the pink one is under the two others. With values, the blue one takes their shape inside the circle of the highest. */
export const face: Face = (canvases, { size, sheets, alert, at, data }) => {
  const half = size / 2, [pink, second, blue] = sheets
  const far = data ? 0 : 0.075, place = alert ? [[0, 0], [-0.055, -0.03], [0.055, 0.03]] : [[-far, -far * 0.6], [far, -far * 0.6], [0, far * 1.15]]
  const radius = alert ? [0.5, 0.33, 0.33] : data ? [0.27, 0.5, 0.5] : [0.36, 0.36, 0.36]
  ;[pink, second, blue].forEach((color, k) => {
    const ctx = canvases[k], [x, y] = place[k]
    ctx.fillStyle = `rgb(${color.join()})`; ctx.beginPath()
    if (data && !alert && k === 2) for (let i = 0; i <= 240; i++) { const t = (i / 240) * TAU, r = size * (0.3 + 0.2 * at(t + Math.PI / 2)); ctx.lineTo(half + r * Math.cos(t), half + r * Math.sin(t)) }
    else ctx.arc(half + x * size, half + y * size, radius[k] * size, 0, TAU)
    ctx.fill()
  })
}
