import { GRAIN, lens, paint, SOFT } from '../../lib/gl'
import type { Matter, Reach } from './types'

const FRAG = GRAIN + SOFT + `
uniform sampler2D uCurves;
uniform vec2 uSize; uniform float uDpr, uX0, uLen, uFocus, uBlur, uWide, uFloor, uScene;
uniform vec3 uColor;
float yAt(float x){ float i = clamp(x, 0., uLen - 1.); int a = int(i); int b = min(a + 1, int(uLen) - 1);
  return mix(texelFetch(uCurves, ivec2(a, 0), 0).r, texelFetch(uCurves, ivec2(b, 0), 0).r, fract(i)); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y), p = px / uDpr;
  float x = p.x - uX0, s = uBlur * pow(clamp((abs(x - uFocus) - 8.) / uLen, 0., 1.), 1.3);
  float near = 0., far = 0., all = 0.; int col = int(clamp(x, 0., uLen - 1.));
  // Most of the zone is empty: the top and the bottom of what can be reached from here say so at once.
  bool empty = p.y < texelFetch(uCurves, ivec2(col, 2), 0).r || p.y > texelFetch(uCurves, ivec2(col, 3), 0).r;
  if (s < 1.2 && !empty) {
    float d = 1e4; vec2 a = vec2(clamp(floor(x) - 6., 0., uLen - 1.), 0.); a.y = yAt(a.x);
    for (int i = 0; i < 13; i++) {
      vec2 b = vec2(min(a.x + 1., uLen - 1.), 0.); b.y = yAt(b.x);
      vec2 v = b - a, q = vec2(x, p.y) - a; d = min(d, length(q - v * clamp(dot(q, v) / max(dot(v, v), 1e-4), 0., 1.))); a = b;
    }
    near = soft(d, uWide, .5);
  }
  int stride = s < 5. ? 2 : 1;
  if (s > .3 && !empty) for (int k = -16; k <= 16; k += stride) {
    float o = (float(k) + (h(px) - .5) * .5) * .165, g = exp(-.5 * o * o), at = x + o * s;
    all += g;
    if (at < uLen && (at >= 0. || uX0 < 1.)) far += g * soft(p.y - yAt(at), (uWide + s * .42) * texelFetch(uCurves, ivec2(int(clamp(at, 0., uLen - 1.)), 1), 0).r, s);
  }
  float c = mix(near, far / max(all, 1e-4), smoothstep(.3, 1.2, s));
  c *= 1. - smoothstep(uFloor - 12., uFloor + 8., p.y);
  if (uX0 < 1. && uScene < .5) c *= smoothstep(-1., max(1., s * 2.4), x);
  float r = uSize.y;
  if (uScene > .5) c += (1. - c) * smoothstep(0., r * .12, p.y) * min(1., uSize.x / 900.) * (.10 * soft(length(p - vec2(uSize.x * .86, r * .32)), r * .24, r * .055) + .07 * soft(length(p - vec2(uSize.x * .68, r * .22)), r * .10, r * .03));
  c *= 1. + (h(px) - .5) * .14 * smoothstep(0., 5., max(s, uScene * 4.));
  frag = vec4(uColor * c, c);
}`

/** Four rows: the curve, how much a slope thickens it, then the top and the bottom of what each column can show. */
const rows = (curve: Float32Array, focus: number, blur: number, wide: number) => {
  const n = curve.length, out = new Float32Array(n * 4), at = (i: number) => curve[Math.max(0, Math.min(n - 1, i))]
  out.set(curve)
  const steep = curve.map((_, i) => Math.min(3, Math.hypot(1, (at(i + 2) - at(i - 2)) / 4)))
  // Averaged on 11 pixels: a sudden change would leave stripes in the blur.
  for (let i = 0, sum = 0; i < n; i++) { if (!i) for (let j = -5; j <= 5; j++) sum += steep[Math.max(0, j)]; else sum += steep[Math.min(n - 1, i + 5)] - steep[Math.max(0, i - 6)]; out[n + i] = sum / 11 }
  for (let i = 0; i < n; i++) {
    const s = blur * Math.min(1, Math.max(0, (Math.abs(i - focus) - 8) / n)) ** 1.3, far = Math.ceil(s * 2.7) + 8
    let top = Infinity, low = -Infinity
    for (let j = Math.max(0, i - far); j <= Math.min(n - 1, i + far); j++) { const w = (wide + s * 0.42) * out[n + j]; top = Math.min(top, curve[j] - w); low = Math.max(low, curve[j] + w) }
    out[n * 2 + i] = top - s * 2.7 - 2; out[n * 3 + i] = low + s * 2.7 + 2
  }
  return out
}

export const follows = true
const most = (height: number, scene?: boolean) => Math.min(scene ? 34 : 19, height * 0.055) * lens()
export const reach: Reach = (part, height) => most(height) * Math.max(0, 1 - part) ** 1.3 * 1.7

/** A lens on the curve. What matters now is sharp, the rest is out of focus. A thin line crosses all of it, so that every value can be read. */
export const matter: Matter = (ctx, { width, height, dpr, curve, x0, floor, color, sheets, alert, place, emphasis, focus }) => {
  const len = curve.length, scene = place === 'scene', end = len - 1, at = scene ? Math.min(end, width * 0.72) : focus ?? end
  const blur = emphasis === 'even' && focus === undefined ? 0 : most(Math.min(height, width * 0.45), scene), wide = scene ? 3.6 : 2.6
  paint(ctx, FRAG, width, height, dpr, { uX0: x0, uLen: len, uFocus: at, uBlur: blur, uWide: wide, uFloor: scene ? height + 40 : floor, uScene: scene && lens() ? 1 : 0, uColor: color.map((c) => c / 255) }, { data: rows(curve, at, blur, wide), width: len, height: 4 })
  ctx.beginPath(); for (let x = 0; x < len; x++) ctx.lineTo(x0 + x, curve[x])
  ctx.strokeStyle = `rgb(${color.join()})`; ctx.lineWidth = 1.25; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke()
  if (scene || emphasis === 'even') return
  ctx.beginPath(); ctx.arc(x0 + end, curve[end], 6, 0, Math.PI * 2); ctx.fillStyle = `rgb(${(alert ? color : sheets[0]).join()})`; ctx.fill()
}
