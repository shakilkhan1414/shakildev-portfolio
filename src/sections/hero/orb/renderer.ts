import { fibonacciSphere, ring, type Cloud } from './geometry'
import { multiply, perspective, rotationXYZ, translation } from './matrix'

/**
 * The hero's particle orb in plain WebGL 1 (no three.js): a sphere of points that breathes, plus a tilted
 * orbit ring, blended additively over the page. Same shaders and camera as the original three.js version
 * (45° lens at distance 6), at a fraction of the download.
 */
const vertex = `
  attribute vec3 position;
  attribute float aSeed;
  uniform mat4 uModelView;
  uniform mat4 uProjection;
  uniform float uTime;
  uniform float uSize;
  varying float vMix;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float n = sin(p.x * 2.6 + uTime * 0.6) * sin(p.y * 3.1 + uTime * 0.8) * sin(p.z * 2.9 + uTime * 0.5);
    p *= 1.0 + 0.16 * n + 0.03 * sin(uTime * 1.5 + aSeed * 6.28);
    vec4 mv = uModelView * vec4(p, 1.0);
    gl_Position = uProjection * mv;
    gl_PointSize = uSize * (0.6 + aSeed) * (6.0 / -mv.z);
    vMix = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
    vAlpha = 0.35 + 0.65 * smoothstep(-1.2, 1.2, p.z);
  }
`
const fragment = `
  precision mediump float;
  varying float vMix;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 violet = vec3(0.655, 0.545, 0.98);
    vec3 pink = vec3(0.957, 0.447, 0.714);
    vec3 col = mix(pink, mix(violet, cyan, smoothstep(0.35, 1.0, vMix)), smoothstep(0.0, 0.45, vMix));
    gl_FragColor = vec4(col, a * vAlpha);
  }
`

type OrbOptions = { count: number; size: number; powerPreference?: WebGLPowerPreference }
export type OrbRenderer = {
  /** Match the drawing buffer to the canvas' CSS size at the given pixel ratio. */
  resize(cssWidth: number, cssHeight: number, dpr: number): void
  /** Advance by `dt` seconds and draw. `pointer` is the mouse relative to the canvas, -1..1 on each axis. */
  frame(dt: number, pointer: { x: number; y: number }): void
  dispose(): void
}

const RING_TILT = rotationXYZ(0.45, 0, 0.2)
const VIEW = translation(0, 0, -6)
const FOV = (45 * Math.PI) / 180

export function createOrbRenderer(canvas: HTMLCanvasElement, { count, size, powerPreference = 'default' }: OrbOptions): OrbRenderer | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false, stencil: false, powerPreference }) as WebGLRenderingContext | null
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`Orb shader: ${gl.getShaderInfoLog(s)}`)
    return s
  }
  const vs = compile(gl.VERTEX_SHADER, vertex)
  const fs = compile(gl.FRAGMENT_SHADER, fragment)
  const program = gl.createProgram()!
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Orb program: ${gl.getProgramInfoLog(program)}`)
  gl.deleteShader(vs)
  gl.deleteShader(fs)

  const aPos = gl.getAttribLocation(program, 'position')
  const aSeed = gl.getAttribLocation(program, 'aSeed')
  const uModelView = gl.getUniformLocation(program, 'uModelView')
  const uProjection = gl.getUniformLocation(program, 'uProjection')
  const uTime = gl.getUniformLocation(program, 'uTime')
  const uSize = gl.getUniformLocation(program, 'uSize')

  const upload = (data: Float32Array) => {
    const b = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    return b
  }
  const mesh = (c: Cloud) => ({ pos: upload(c.pos), seed: upload(c.seed), n: c.seed.length })
  const sphere = mesh(fibonacciSphere(count, 1.55))
  const orbit = mesh(ring(Math.round(count / 4), 2.35))

  gl.useProgram(program)
  gl.uniform1f(uSize, size)
  gl.disable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
  gl.clearColor(0, 0, 0, 0)

  let time = 0
  let rx = 0
  let ry = 0
  let rz = 0
  let projection = perspective(FOV, 1, 0.1, 2000)

  const draw = (m: typeof sphere, modelView: Float32Array) => {
    gl.uniformMatrix4fv(uModelView, false, modelView)
    gl.bindBuffer(gl.ARRAY_BUFFER, m.pos)
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0)
    gl.bindBuffer(gl.ARRAY_BUFFER, m.seed)
    gl.enableVertexAttribArray(aSeed)
    gl.vertexAttribPointer(aSeed, 1, gl.FLOAT, false, 0, 0)
    gl.drawArrays(gl.POINTS, 0, m.n)
  }

  return {
    resize(w, h, dpr) {
      const bw = Math.max(1, Math.round(w * dpr))
      const bh = Math.max(1, Math.round(h * dpr))
      canvas.width = bw
      canvas.height = bh
      gl.viewport(0, 0, bw, bh)
      projection = perspective(FOV, bw / bh, 0.1, 2000)
    },
    frame(dt, pointer) {
      if (gl.isContextLost()) return
      time += dt
      ry += dt * 0.12
      rx += (pointer.y * 0.35 - rx) * 0.04
      rz += (-pointer.x * 0.25 - rz) * 0.04
      const group = multiply(VIEW, rotationXYZ(rx, ry, rz))
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniformMatrix4fv(uProjection, false, projection)
      gl.uniform1f(uTime, time)
      draw(sphere, group)
      draw(orbit, multiply(group, RING_TILT))
    },
    dispose() {
      for (const b of [sphere.pos, sphere.seed, orbit.pos, orbit.seed]) gl.deleteBuffer(b)
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
