import type { Face } from './types'

/** An eclipse. The halo reaches further where the value is higher. */
export const face: Face = ([ctx], { size, color, dark, at, data }) => {
  const S = ctx.canvas.width, img = ctx.createImageData(S, S), px = img.data, r0 = 0.3, soft = 1 / S
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S - 0.5, v = y / S - 0.5, r = Math.hypot(u, v), o = (y * S + x) * 4
    if (r < r0 - 0.012 || r > 0.5) continue
    const th = Math.atan2(v, u), lit = 0.5 + 0.5 * Math.cos(th + 2.2)
    const reach = data ? 0.01 + 0.1 * at(th + Math.PI / 2) : 0.055
    const rim = Math.exp(-Math.abs(r - r0) / Math.max(0.006, soft * 1.2)) * (data ? 0.75 : lit ** 1.2) * 1.6
    const halo = r > r0 ? Math.exp(-(r - r0) / reach) * (data ? 0.45 + 0.75 * at(th + Math.PI / 2) : 0.25 + 0.9 * lit * lit) * -Math.log(rnd() || 1e-4) : 0
    const fade = Math.min(1, Math.max(0, (0.5 - r) / 0.05))
    if (dark) {
      let top = 0
      for (let c = 0; c < 3; c++) {
        const k = color[c] / 255, w = 1 - Math.exp(-1.5 * (halo * k ** 1.5 + rim * (0.5 + k * 0.6)))
        px[o + c] = w * 255; top = Math.max(top, w)
      }
      if (top > 0) for (let c = 0; c < 3; c++) px[o + c] = Math.min(255, px[o + c] / top)
      px[o + 3] = Math.min(1, top * 1.15) * fade * 255
    } else {
      px[o] = color[0]; px[o + 1] = color[1]; px[o + 2] = color[2]
      px[o + 3] = (1 - Math.exp(-1.6 * (halo + rim * 0.4))) * fade * 255
    }
  }
  ctx.putImageData(img, 0, 0)
  void size
}
