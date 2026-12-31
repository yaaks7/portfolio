import { GRAIN, lens, paint, SOFT } from '../../lib/gl'
import type { RGB } from '../../lib/use-look'
import type { EffectMatter } from './types'

const HEAD = GRAIN + SOFT + `
uniform vec2 uSize; uniform float uDpr, uT, uLens; uniform vec3 uColor;
vec2 px, p;
#define START px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y); p = px / uDpr;
vec4 ink(float c){ c = clamp(c * (1. + (h(px) - .5) * .14), 0., 1.); return vec4(uColor * c, c); }
`
// A ring that comes into focus where someone speaks.
const RING = HEAD + `
uniform float uLevel, uEven, uTurn;
void main(){ START
  vec2 q = p - uSize * .5; float S = min(uSize.x, uSize.y), r = length(q), th = atan(q.y, q.x);
  float lean = mix(pow(.5 + .5 * cos(th - uTurn), 1.5), .35 + .65 * uLevel, uEven), away = 1. - clamp(lean * (.7 + .5 * uLevel), 0., 1.);
  float bend = .5 * sin(2. * th + uT * .8) + .3 * sin(3. * th - uT * 1.1) + .2 * sin(5. * th + uT * 1.7);
  float R = S * (.335 + (.004 + .035 * uLevel) * bend), w = S * (.014 + .012 * uLevel + .012 * away), s = uLens * S * .034 * away;
  frag = ink(soft(r - R, w, s) * (1. - smoothstep(.44, .5, r / S)));
}`
// The head of the light is sharp, its tail is already out of focus.
const EDGE = HEAD + `
uniform float uPad, uRadius, uHead, uLevel, uPower;
void main(){ START
  vec2 half_ = uSize * .5 - uPad, q = p - uSize * .5, e = abs(q) - half_ + uRadius;
  float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - uRadius - 1.5;
  vec2 b = clamp(q, -half_, half_) + half_; float w = 2. * half_.x, h_ = 2. * half_.y, len = 2. * (w + h_), s;
  vec4 to = vec4(abs(q.y + half_.y), abs(q.x - half_.x), abs(q.y - half_.y), abs(q.x + half_.x)); float m = min(min(to.x, to.y), min(to.z, to.w));
  if (m == to.x) s = b.x; else if (m == to.y) s = w + b.y; else if (m == to.z) s = w + h_ + w - b.x; else s = len - b.y;
  float c;
  if (uHead >= 0.) { float back = mod(uHead - s, len) / len; c = soft(d - back * 10., 1.6 + back * 8., uLens * (.4 + back * 22.)) * exp(-back * 5.) * smoothstep(0., 4. / len, back) * smoothstep(1., .9, back); }
  else { float u = p.x / uSize.x - .5, sw = .16 + .22 * uLevel, up = m == to.z ? uLevel * exp(-(u / sw) * (u / sw)) : 0.; up *= .8 + .2 * sin(u * 30. + uT * 5.) * sin(u * 13. - uT * 3.); c = soft(d - up * 6., 1.2 + 8. * up, uLens * (.5 + 3.5 * (1. - uLevel) * step(.02, up))) * (m == to.z ? 1. : .35); }
  frag = ink(c * uPower * smoothstep(0., uPad * .6, min(min(p.x, p.y), min(uSize.x - p.x, uSize.y - p.y))));
}`
// Large discs far behind the lens. The picture comes into focus under them.
const VEIL = HEAD + `
uniform float uOpen; uniform vec3 uBg, uNow;
void main(){ START
  float R = max(uSize.x, uSize.y), t = uT * .45; vec2 c = uSize * .5; vec3 col = uBg;
  for (int i = 0; i < 4; i++) {
    float k = float(i), a = t * (.7 + .2 * k) + k * 2.1, far = .5 + .5 * sin(t * 1.3 + k * 1.9);
    float disc = soft(length(p - c - vec2(cos(a), sin(a * 1.2)) * R * (.20 + .05 * k)), R * (.20 - .032 * k), R * mix(.012, .075, far) * max(uLens, .1));
    col = mix(col, i == 3 ? uNow : uColor, disc * (i == 3 ? .85 : .16 + .10 * k));
  }
  float keep = 1. - smoothstep(0., .75, uOpen); col += (h(px) - .5) * .03;
  frag = vec4(col, 1.) * keep;
}`
const FRONT = HEAD + `
uniform vec2 uAt; uniform float uR, uPower;
void main(){ START
  float d = length(p - uAt) - uR;
  frag = ink(max(soft(d + 34., 30., 20. * max(uLens, .1)) * .22, soft(d, 1.6, .5)) * uPower);
}`

const rgb = (c: RGB) => c.map((v) => v / 255)
/** Without WebGL, plain lines say the same thing. */
const orFlat = (ctx: CanvasRenderingContext2D, color: RGB, soft: () => void, flat: () => void) => {
  try { soft() } catch { ctx.strokeStyle = ctx.fillStyle = `rgb(${color.join()})`; flat() }
}

export const matter: EffectMatter = {
  ring: (ctx, { width, height, dpr, t, color, level, even, turn }) => orFlat(ctx, color,
    () => paint(ctx, RING, width, height, dpr, { uT: t, uLens: lens(), uColor: rgb(color), uLevel: level, uEven: even, uTurn: turn }),
    () => { ctx.lineWidth = 3 + 5 * level; ctx.beginPath(); ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.335, 0, 6.2832); ctx.stroke() }),
  // Blue is the present: this is what is being done right now.
  edge: (ctx, { width, height, dpr, t, color, sheets, alert, pad, radius, head, level, power }) => orFlat(ctx, alert ? color : sheets[0],
    () => paint(ctx, EDGE, width, height, dpr, { uT: t, uLens: lens(), uColor: rgb(alert ? color : sheets[0]), uPad: pad, uRadius: radius, uHead: head ?? -1, uLevel: level, uPower: power }),
    () => { ctx.globalAlpha = power * (head === null ? 0.3 + 0.7 * level : 0.8); ctx.beginPath(); ctx.roundRect(pad, pad, width - 2 * pad, height - 2 * pad, radius); ctx.stroke() }),
  veil: (ctx, { width, height, dpr, t, color, sheets, bg, open }) => orFlat(ctx, bg,
    () => paint(ctx, VEIL, width, height, dpr, { uT: t, uLens: lens(), uColor: rgb(color), uNow: rgb(sheets[0]), uBg: rgb(bg), uOpen: open }),
    () => { ctx.globalAlpha = 1 - open; ctx.fillRect(0, 0, width, height) }),
  front: (ctx, { width, height, dpr, color, x, y, r, power }) => orFlat(ctx, color,
    () => paint(ctx, FRONT, width, height, dpr, { uLens: lens(), uColor: rgb(color), uAt: [x, y], uR: r, uPower: power }),
    () => { ctx.globalAlpha = power; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke() }),
}
