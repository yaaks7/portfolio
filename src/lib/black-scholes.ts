// The formulas of the app: backend/model.py and greeks.py in yaaks7/options-pricing. Theta is per day, vega and rho for one point.
export type Option = { s: number; k: number; t: number; r: number; v: number; type: 'call' | 'put' }

const phi = (x: number) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI)

/** Normal distribution, by its series near zero and by a continued fraction in the tails. Good to 1e-12. */
export function normal(x: number): number {
  const a = Math.abs(x)
  if (a > 38) return x > 0 ? 1 : 0
  if (a < 3) {
    let term = a, sum = a
    for (let i = 3; Math.abs(term) > 1e-17; i += 2) { term *= a * a / i; sum += term }
    return 0.5 + Math.sign(x) * phi(a) * sum
  }
  let f = 0
  for (let i = 60; i > 0; i--) f = i / (a + f)
  const tail = phi(a) / (a + f)
  return x > 0 ? 1 - tail : tail
}

export function price({ s, k, t, r, v, type }: Option) {
  const sign = type === 'call' ? 1 : -1
  if (t <= 0 || v <= 0 || s <= 0) return Math.max(0, sign * (s - k * Math.exp(-r * t)))
  const d1 = (Math.log(s / k) + (r + v * v / 2) * t) / (v * Math.sqrt(t)), d2 = d1 - v * Math.sqrt(t)
  return sign * (s * normal(sign * d1) - k * Math.exp(-r * t) * normal(sign * d2))
}

export function greeks({ s, k, t, r, v, type }: Option) {
  const sign = type === 'call' ? 1 : -1, root = Math.sqrt(t)
  const d1 = (Math.log(s / k) + (r + v * v / 2) * t) / (v * root), d2 = d1 - v * root, late = k * Math.exp(-r * t) * normal(sign * d2)
  return {
    delta: sign * normal(sign * d1),
    gamma: phi(d1) / (s * v * root),
    theta: (-(s * phi(d1) * v) / (2 * root) - sign * r * late) / 365,
    vega: s * phi(d1) * root / 100,
    rho: sign * t * late / 100,
  }
}
