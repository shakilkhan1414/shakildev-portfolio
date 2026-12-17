import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { currentHeroSceneSettings } from './sceneSettings'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aSeed;
  varying float vMix;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float n = sin(p.x * 2.6 + uTime * 0.6) * sin(p.y * 3.1 + uTime * 0.8) * sin(p.z * 2.9 + uTime * 0.5);
    p *= 1.0 + 0.16 * n + 0.03 * sin(uTime * 1.5 + aSeed * 6.28);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aSeed) * (6.0 / -mv.z);
    vMix = clamp(p.y * 0.5 + 0.5, 0.0, 1.0);
    vAlpha = 0.35 + 0.65 * smoothstep(-1.2, 1.2, p.z);
  }
`
const fragment = /* glsl */ `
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

function fibonacciSphere(count: number, radius: number) {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = golden * i
    pos.set([Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius], i * 3)
    seed[i] = Math.random()
  }
  return { pos, seed }
}

function ring(count: number, radius: number) {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const jitter = (Math.random() - 0.5) * 0.18
    pos.set([Math.cos(a) * (radius + jitter), (Math.random() - 0.5) * 0.06, Math.sin(a) * (radius + jitter)], i * 3)
    seed[i] = Math.random() * 0.6
  }
  return { pos, seed }
}

function Particles({ count, size }: { count: number; size: number }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const sphere = useMemo(() => fibonacciSphere(count, 1.55), [count])
  const orbit = useMemo(() => ring(Math.round(count / 4), 2.35), [count])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSize: { value: size } }), [size])
  const material = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    [uniforms],
  )

  useFrame((_, dt) => {
    uniforms.uTime.value += dt
    const g = group.current
    if (!g) return
    g.rotation.y += dt * 0.12
    g.rotation.x += (pointer.y * 0.35 - g.rotation.x) * 0.04
    g.rotation.z += (-pointer.x * 0.25 - g.rotation.z) * 0.04
  })

  return (
    <group ref={group}>
      <points material={material}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[sphere.pos, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[sphere.seed, 1]} />
        </bufferGeometry>
      </points>
      <points material={material} rotation={[0.45, 0, 0.2]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbit.pos, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[orbit.seed, 1]} />
        </bufferGeometry>
      </points>
    </group>
  )
}

/** WebGL particle orb behind the portrait. Loaded lazily; pauses when scrolled out of view. */
export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [settings] = useState(currentHeroSceneSettings)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={settings.dpr}
        gl={{ antialias: false, alpha: true, powerPreference: settings.powerPreference }}
        frameloop={visible ? 'always' : 'never'}
      >
        <Particles count={settings.count} size={settings.size} />
      </Canvas>
    </div>
  )
}
