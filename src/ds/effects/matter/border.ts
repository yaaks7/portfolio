/** Walks along the border of a rounded rectangle, clockwise from the top left. Gives a point and the direction that leaves the block. */
export function border(w: number, h: number, r: number) {
  const a = w - 2 * r, b = h - 2 * r, arc = (Math.PI * r) / 2, length = 2 * (a + b) + 4 * arc
  const sides = [[a, r, 0, 0], [b, w, r, 1], [a, w - r, h, 2], [b, 0, h - r, 3]] as const
  const at = (s: number): [x: number, y: number, nx: number, ny: number] => {
    s = ((s % length) + length) % length
    for (const [size, x, y, k] of sides) {
      // Each side starts after a corner and turns a quarter more than the one before.
      const q = (k * Math.PI) / 2, dx = Math.round(Math.cos(q)), dy = Math.round(Math.sin(q)), nx = dy, ny = -dx
      if (s < size) return [x + dx * s, y + dy * s, nx, ny]
      s -= size
      if (s < arc) { const t = s / r, ox = nx * Math.cos(t) + dx * Math.sin(t), oy = ny * Math.cos(t) + dy * Math.sin(t); return [x + dx * size - nx * r + ox * r, y + dy * size - ny * r + oy * r, ox, oy] }
      s -= arc
    }
    return [r, 0, 0, -1]
  }
  return { length, at }
}
/** Strength of the light at `s`: a long tail behind the head, a short glow in front of it. */
export function tail(s: number, head: number, length: number) {
  const behind = (((head - s) % length) + length) % length
  return Math.exp(-behind / (length * 0.13)) + Math.exp(-(length - behind) / 10)
}
/** Height of a voice along the bottom, from the middle to the sides. */
export const swell = (u: number, level: number) => level * Math.exp(-(((u - 0.5) / (0.16 + 0.22 * level)) ** 2))
