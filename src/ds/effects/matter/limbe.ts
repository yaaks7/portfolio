import { GRAIN, paint } from '../../lib/gl'
import type { RGB } from '../../lib/use-look'
import type { EffectMatter } from './types'

// Light seen through dust: the grain stays in place and the light moves behind it.
const HEAD = GRAIN + `
uniform vec2 uSize; uniform float uDpr, uDark, uT; uniform vec3 uColor;
vec2 px, p;
#define START px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y); p = px / uDpr;
vec4 lit(float light, float core, float haze){
  float a = light * grain(px) + core * .9, b = haze * grain(px + 71.3), c = haze * grain(px + 193.7);
  if (uDark > .5) {
    vec3 deep = pow(uColor, vec3(2.4)), near = mix(uColor, vec3(1.), .55);
    vec3 rgb = 1. - exp(-1.35 * (a * near + b * deep + c * deep * vec3(.45, .06, .28)));
    return vec4(rgb, max(rgb.r, max(rgb.g, rgb.b)));
  }
  float ink = 1. - exp(-1.5 * (light * grain(px) * .9 + core * .5 + b * .9));
  return vec4(uColor * ink, ink);
}
`
const RING = HEAD + `
uniform float uLevel, uEven, uTurn;
void main(){ START
  vec2 q = p - uSize * .5; float S = min(uSize.x, uSize.y), r = length(q), th = atan(q.y, q.x);
  float light = 0., core = 0., haze = 0., lean = .5 + .5 * cos(th - uTurn);
  float side = mix(.10 + .90 * pow(lean, 1.7), .82, uEven);
  for (int i = 0; i < 5; i++) {
    float k = float(i), v = uT * (.55 + .13 * k);
    float bend = .50 * sin(2. * th + v + k * .7) + .32 * sin(3. * th - v * 1.4 + k * 1.3) + .18 * sin(5. * th + v * 2.1 - k * .9);
    float R = S * (.315 + (.006 + .012 * k) * bend + uLevel * (.05 + .016 * k) * bend + uLevel * .014);
    float d = r - R, amp = side * (i == 0 ? 1. : .7 / pow(k, .6)) * (.72 + .5 * uLevel), w = S * (.006 + .005 * k);
    light += amp * exp(-(d / w) * (d / w));
    haze += amp * exp(-abs(d) / (w * (d > 0. ? 5.5 : 2.2))) * .34;
    if (i == 0) core += amp * exp(-(d / (S * .0055)) * (d / (S * .0055)));
  }
  float fade = 1. - smoothstep(.40, .5, r / S);
  frag = lit(light * fade, core * fade, haze * fade);
}`
const EDGE = HEAD + `
uniform float uPad, uRadius, uHead, uLevel, uPower;
void main(){ START
  vec2 half_ = uSize * .5 - uPad, q = p - uSize * .5, e = abs(q) - half_ + uRadius;
  float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - uRadius;
  vec2 b = clamp(q, -half_, half_) + half_; float w = 2. * half_.x, h_ = 2. * half_.y, len = 2. * (w + h_), s;
  // The nearest side, counted clockwise from the top left corner.
  vec4 to = vec4(abs(q.y + half_.y), abs(q.x - half_.x), abs(q.y - half_.y), abs(q.x + half_.x));
  float m = min(min(to.x, to.y), min(to.z, to.w));
  if (m == to.x) s = b.x; else if (m == to.y) s = w + b.y; else if (m == to.z) s = w + h_ + w - b.x; else s = len - b.y;
  float amp, reach = 5.;
  if (uHead >= 0.) { float back = mod(uHead - s, len); amp = exp(-back / (len * .13)) + exp(-(len - back) / 10.); reach = 3. + 5. * amp; }
  else { float u = p.x / uSize.x - .5, sw = .16 + .22 * uLevel, up = uLevel * exp(-(u / sw) * (u / sw)); up *= .82 + .18 * sin(u * 34. + uT * 5.) * sin(u * 13. - uT * 3.); amp = m == to.z ? .30 + 1.5 * up : .30 * (1. - .8 * smoothstep(.0, 1., (half_.y - q.y) / uSize.y)); reach = 2. + 15. * up; }
  float inside = d < 0. ? .42 : 1.;
  float line = exp(-(d / 1.1) * (d / 1.1)), near = exp(-(d / reach) * (d / reach)) * inside, far = exp(-abs(d) / (reach * 1.6)) * inside;
  float edge = smoothstep(0., uPad * .8, min(min(p.x, p.y), min(uSize.x - p.x, uSize.y - p.y)));
  frag = lit(near * amp * .7 * edge, line * amp, far * amp * .75 * edge) * uPower;
}`
const VEIL = HEAD + `
uniform float uOpen; uniform vec3 uBg;
void main(){ START
  // The same strands as the curve of a chart, crossing the frame and never still.
  float u = p.x / uSize.x, H = uSize.y, t = uT * .55, light = 0., core = 0., haze = .05;
  for (int i = 0; i < 5; i++) {
    float k = float(i), v = t * (1. - .09 * k) - k * .34;
    float y = H * (.52 + .17 * sin(u * 4.1 - v) + .10 * sin(u * 8.7 - v * 1.6 + 1.) + .035 * exp(-k) * sin(u * 23. - v * 2.4));
    float d = p.y - y, w = H * (.010 + .011 * k), amp = (i == 0 ? 1. : .75 / pow(k, .55)) * (.55 + .45 * sin(u * 3.1 + t * 1.3));
    light += amp * exp(-(d / w) * (d / w)); haze += amp * exp(-abs(d) / (w * (d > 0. ? 7. : 3.4))) * .30;
    if (i == 0) core = amp * exp(-(d / (H * .006)) * (d / (H * .006)));
  }
  // The picture comes through grain by grain, first where the light is strong.
  float when = .62 * h(floor(px / max(1., uDpr)) + 7.) + .38 * (1. - clamp(haze, 0., 1.)), gone = uOpen * 1.16 - .08;
  float keep = smoothstep(gone - .03, gone + .03, when), spark = uOpen > 0. ? exp(-abs(when - gone) / .05) * (1. - uOpen) : 0.;
  vec4 c = lit(light + spark * .8, core, haze);
  frag = vec4(c.rgb + uBg * (1. - c.a), 1.) * keep;
}`
const FRONT = HEAD + `
uniform vec2 uAt; uniform float uR, uPower;
void main(){ START
  vec2 q = p - uAt; float r = length(q), th = atan(q.y, q.x), light = 0., core = 0., haze = 0.;
  for (int i = 0; i < 5; i++) {
    float k = float(i), wob = (3. + uR * .012) * sin(3. * th + k + uT * 4.) + (2. + uR * .008) * sin(7. * th - k * 1.7 - uT * 3.);
    float d = r - uR + k * (5. + uR * .022) + wob * (.3 + k * .3), amp = i == 0 ? 1. : .7 / pow(k, .7), w = 5. + uR * .010 + k * 3.;
    light += amp * exp(-(d / w) * (d / w)); haze += amp * exp(-abs(d) / (w * (d > 0. ? 4.5 : 2.4))) * .4;
    if (i == 0) core += exp(-(d / 2.2) * (d / 2.2));
  }
  frag = lit(light, core, haze) * uPower;
}`

const rgb = (c: RGB) => c.map((v) => v / 255)
/** Without WebGL, plain lines say the same thing. */
const orFlat = (ctx: CanvasRenderingContext2D, color: RGB, light: () => void, flat: () => void) => {
  try { light() } catch { ctx.strokeStyle = ctx.fillStyle = `rgb(${color.join()})`; flat() }
}

export const matter: EffectMatter = {
  ring: (ctx, { width, height, dpr, t, color, dark, level, even, turn }) => orFlat(ctx, color,
    () => paint(ctx, RING, width, height, dpr, { uT: t, uDark: dark ? 1 : 0, uColor: rgb(color), uLevel: level, uEven: even, uTurn: turn }),
    () => { for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.9 - i * 0.3; ctx.beginPath(); ctx.arc(width / 2, height / 2, Math.min(width, height) * (0.31 + i * 0.012 * (1 + 4 * level)), 0, 6.2832); ctx.stroke() } }),
  edge: (ctx, { width, height, dpr, t, color, dark, pad, radius, head, level, power }) => orFlat(ctx, color,
    () => paint(ctx, EDGE, width, height, dpr, { uT: t, uDark: dark ? 1 : 0, uColor: rgb(color), uPad: pad, uRadius: radius, uHead: head ?? -1, uLevel: level, uPower: power }),
    () => { ctx.globalAlpha = power * (head === null ? 0.3 + 0.7 * level : 0.8); ctx.beginPath(); ctx.roundRect(pad, pad, width - 2 * pad, height - 2 * pad, radius); ctx.stroke() }),
  veil: (ctx, { width, height, dpr, t, color, bg, dark, open }) => orFlat(ctx, color,
    () => paint(ctx, VEIL, width, height, dpr, { uT: t, uDark: dark ? 1 : 0, uColor: rgb(color), uBg: rgb(bg), uOpen: open }),
    () => { ctx.globalAlpha = 1 - open; ctx.fillStyle = `rgb(${bg.join()})`; ctx.fillRect(0, 0, width, height) }),
  front: (ctx, { width, height, dpr, t, color, dark, x, y, r, power }) => orFlat(ctx, color,
    () => paint(ctx, FRONT, width, height, dpr, { uT: t, uDark: dark ? 1 : 0, uColor: rgb(color), uAt: [x, y], uR: r, uPower: power }),
    () => { ctx.globalAlpha = power; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke() }),
}
