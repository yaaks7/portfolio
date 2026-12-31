// One hidden WebGL canvas for the whole page. Every drawing asks for one frame, then copies it, so a page never holds more than one context.
const VERT = `#version 300 es
void main(){ vec2 v = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.); gl_Position = vec4(v, 0., 1.); }`
/** Shared by the shaders: a stable random number per pixel, and grain made from it. */
export const GRAIN = `#version 300 es
precision highp float;
precision highp sampler2D;
out vec4 frag;
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float grain(vec2 p){ return -log(max(h(p), 1e-4)); }
`
/** A band seen through a lens: how much it covers at `d` from its middle, for a half width `w` and a blur `s`. After GRAIN. */
export const SOFT = `
float gauss(float x){ float y = x * x; return sign(x) * sqrt(1. - exp(-y * (1.2732 + .14 * y) / (1. + .14 * y))); }
float soft(float d, float w, float s){ s = max(s, .42) * 1.4142; return .5 * (gauss((w - d) / s) + gauss((w + d) / s)); }
`
/** Someone who asked for more contrast sees no blur at all. */
export const lens = () => (matchMedia('(prefers-contrast: more)').matches ? 0 : 1)
type Shared = { gl: WebGL2RenderingContext; canvas: HTMLCanvasElement; programs: Map<string, WebGLProgram>; tex: WebGLTexture }
let shared: Shared | null = null

function setup(): Shared {
  if (shared && !shared.gl.isContextLost()) return shared
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false })
  if (!gl) throw new Error('WebGL2 is not available')
  gl.bindVertexArray(gl.createVertexArray())
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST)
  return (shared = { gl, canvas, tex, programs: new Map() })
}

function program({ gl, programs }: Shared, frag: string) {
  const known = programs.get(frag)
  if (known) return known
  const p = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  programs.set(frag, p)
  return p
}

/** Draws one frame and copies it at the top left of `ctx`. Sizes are CSS pixels. Throws when WebGL2 is missing. */
export function paint(ctx: CanvasRenderingContext2D, frag: string, width: number, height: number, dpr: number, values: Record<string, number | number[]>, texture?: { data: Float32Array; width: number; height: number }) {
  const s = setup(), { gl, canvas } = s, w = Math.round(width * dpr), hgt = Math.round(height * dpr), p = program(s, frag)
  // The canvas only grows. Resizing it for each drawing would cost more than the drawing.
  if (canvas.width < w) canvas.width = w
  if (canvas.height < hgt) canvas.height = hgt
  gl.viewport(0, 0, w, hgt); gl.useProgram(p)
  if (texture) { gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, texture.width, texture.height, 0, gl.RED, gl.FLOAT, texture.data) }
  for (const [n, v] of Object.entries({ uSize: [width, height], uDpr: dpr, ...values })) {
    const at = gl.getUniformLocation(p, n)
    if (typeof v === 'number') gl.uniform1f(at, v)
    else (v.length === 2 ? gl.uniform2fv : v.length === 3 ? gl.uniform3fv : gl.uniform4fv).call(gl, at, v)
  }
  gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
  ctx.drawImage(canvas, 0, canvas.height - hgt, w, hgt, 0, 0, width, height)
}
