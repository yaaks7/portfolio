import { GRAIN, paint } from '../../lib/gl'
import type { Matter } from './types'

const FRAG = GRAIN + `
uniform sampler2D uCurves;
uniform vec2 uSize; uniform float uDpr, uX0, uLen, uDark, uEven;
#define uTail (1. - uEven)
 uniform vec3 uColor;
float yAt(int row, float x){ float i = clamp(x, 0., uLen - 1.); int a = int(i); int b = min(a + 1, int(uLen) - 1);
  return mix(texelFetch(uCurves, ivec2(a, row), 0).r, texelFetch(uCurves, ivec2(b, row), 0).r, fract(i)); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y); vec2 p = px / uDpr;
  float x = p.x - uX0, t = clamp(x / uLen, 0., 1.);
  float strong = mix(.10 + .90 * pow(t, 2.2), .55 + .45 * t, uEven);
  float light = 0., haze = 0., core = 0.;
  for (int i = 0; i < 5; i++) {
    float k = float(i), d = p.y - yAt(i, x);
    float amp = strong * (i == 0 ? 1. : .75 / pow(k, .55)), w = 3. + 9. * (1. - t) + k * 2.6;
    light += amp * exp(-(d / w) * (d / w)) * .95;
    haze += amp * exp(-abs(d) / (w * 4.2)) * (.30 + .05 * k);
    if (i == 0) { core += amp * exp(-(d / 2.4) * (d / 2.4)); if (d > 0.) haze += exp(-d / (60. + 90. * t)) * amp * .34 * (1. - .85 * uTail * smoothstep(.72, 1., t)); }
  }
  float out_ = max(x - uLen, 0.);
  if (uEven < .5) {
    float r = length(vec2((x - uLen + 1.) * .8, p.y - yAt(0, uLen - 1.)));
    light += 1.5 * exp(-r / 16.) + .35 * exp(-r / 70.); core += 1.2 * exp(-r / 9.);
  }
  light *= exp(-out_ / 11.); haze *= exp(-out_ / 16.); core *= exp(-out_ / 7.);
  float edge = smoothstep(0., 24., p.y) * smoothstep(0., 56., uSize.y - p.y) * smoothstep(-1., 0., x);
  light *= edge; haze *= edge;
  float a = light * grain(px) + core * .9, b = haze * grain(px + 71.3), c = haze * grain(px + 193.7);
  if (uDark > .5) {
    vec3 deep = pow(uColor, vec3(2.4)), near = mix(uColor, vec3(1.), .55);
    vec3 rgb = 1. - exp(-1.35 * (a * near + b * deep + c * deep * vec3(.45, .06, .28)));
    frag = vec4(rgb, max(rgb.r, max(rgb.g, rgb.b)));
  } else {
    float ink = 1. - exp(-1.5 * (light * grain(px) * .9 + core * .5 + haze * grain(px + 71.3) * .9));
    frag = vec4(uColor * ink, ink);
  }
}`

/** Grainy light. Each strand is a real moving average of the series. */
export const matter: Matter = (ctx, { width, height, dpr, curve, strands, x0, color, dark, emphasis }) => {
  const len = curve.length, data = new Float32Array(len * 5)
  ;[curve, ...strands].slice(0, 5).forEach((s, i) => data.set(s, i * len))
  paint(ctx, FRAG, width, height, dpr, { uX0: x0, uLen: len, uDark: dark ? 1 : 0, uEven: emphasis === 'even' ? 1 : 0, uColor: color.map((c) => c / 255) }, { data, width: len, height: 5 })
}
