import { useEffect, useMemo, useRef, type RefObject } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sparkles, Stars } from "@react-three/drei"
import { Bloom, ChromaticAberration, EffectComposer, Noise, Vignette } from "@react-three/postprocessing"
import { useTheme } from "next-themes"
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, MathUtils, NormalBlending, Vector2, type Points } from "three"
import { useThemeColors, type ThemeColors } from "@/shared/hooks/use-theme-colors"

const GALAXY_SEED = 20_211_202
const GALAXY_PARTICLE_COUNT = 16_000
const GALAXY_RADIUS = 7
const GALAXY_ARMS = 3
const GALAXY_SPIN = 1.1
const GALAXY_SCATTER = 0.42
const GALAXY_SCATTER_POWER = 3
const GALAXY_RADIUS_FALLOFF = 1.7
const GALAXY_THICKNESS = 0.32
const GALAXY_CORE_RATIO = 0.42
const GALAXY_POINT_SIZE = 0.036
const GALAXY_IDLE_SPIN = 0.05
const GALAXY_SCROLL_SPIN = 0.45
const GALAXY_TILT: [number, number, number] = [1.12, 0, -0.14]
const GALAXY_POSITION: [number, number, number] = [0, 1, 0]
const CAMERA_HEIGHT = 1.1
const CAMERA_START_Z = 10.5
const CAMERA_END_Z = 1.4
const CAMERA_FOLLOW = 0.05
const CAMERA_DOLLY = 0.08
const POINTER_DRIFT_X = 0.9
const POINTER_DRIFT_Y = 0.5
const CHROMATIC_OFFSET = new Vector2(0.0012, 0.0008)
const STARFIELD = { radius: 60, depth: 40, count: 2600, factor: 3, speed: 0.6 } as const
const CORE_SPARKLES = { count: 120, size: 2.6, speed: 0.3, opacity: 0.8 } as const
const CORE_SPARKLES_SCALE: [number, number, number] = [10, 2, 10]
const FOG_NEAR = 12
const FOG_FAR = 46
const BLOOM_INTENSITY = { dark: 1.25, light: 0.4 } as const
const VIGNETTE_DARKNESS = { dark: 0.9, light: 0.35 } as const

function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296
  }
}

function createGalaxyGeometry(colors: ThemeColors): BufferGeometry {
  const random = seededRandom(GALAXY_SEED)
  const scatter = (radius: number) =>
    Math.pow(random(), GALAXY_SCATTER_POWER) * (random() < 0.5 ? -1 : 1) * GALAXY_SCATTER * radius
  const positions = new Float32Array(GALAXY_PARTICLE_COUNT * 3)
  const vertexColors = new Float32Array(GALAXY_PARTICLE_COUNT * 3)
  const core = new Color(colors.nebulaCore)
  const arm = new Color(colors.neonViolet)
  const rim = new Color(colors.nebulaBlue)
  const mixed = new Color()

  for (let index = 0; index < GALAXY_PARTICLE_COUNT; index += 1) {
    const radius = Math.pow(random(), GALAXY_RADIUS_FALLOFF) * GALAXY_RADIUS
    const angle = ((index % GALAXY_ARMS) / GALAXY_ARMS) * Math.PI * 2 + radius * GALAXY_SPIN
    const offset = index * 3
    positions[offset] = Math.cos(angle) * radius + scatter(radius)
    positions[offset + 1] = scatter(radius) * GALAXY_THICKNESS
    positions[offset + 2] = Math.sin(angle) * radius + scatter(radius)

    const ratio = radius / GALAXY_RADIUS
    if (ratio < GALAXY_CORE_RATIO) {
      mixed.lerpColors(core, arm, ratio / GALAXY_CORE_RATIO)
    } else {
      mixed.lerpColors(arm, rim, (ratio - GALAXY_CORE_RATIO) / (1 - GALAXY_CORE_RATIO))
    }
    vertexColors[offset] = mixed.r
    vertexColors[offset + 1] = mixed.g
    vertexColors[offset + 2] = mixed.b
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  geometry.setAttribute("color", new BufferAttribute(vertexColors, 3))
  return geometry
}

type GalaxyFieldProps = {
  colors: ThemeColors
  progress: RefObject<number>
  additive: boolean
}

function GalaxyField({ colors, progress, additive }: GalaxyFieldProps) {
  const pointsRef = useRef<Points>(null)
  const geometry = useMemo(() => createGalaxyGeometry(colors), [colors])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    const points = pointsRef.current
    if (points !== null) {
      points.rotation.y += delta * (GALAXY_IDLE_SPIN + progress.current * GALAXY_SCROLL_SPIN)
    }
  })

  return (
    <group position={GALAXY_POSITION} rotation={GALAXY_TILT}>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          size={GALAXY_POINT_SIZE}
          sizeAttenuation
          vertexColors
          transparent
          depthWrite={false}
          blending={additive ? AdditiveBlending : NormalBlending}
          toneMapped={false}
        />
      </points>
    </group>
  )
}

function CameraRig({ progress }: { progress: RefObject<number> }) {
  useFrame((state) => {
    const { camera, pointer } = state
    const targetZ = MathUtils.lerp(CAMERA_START_Z, CAMERA_END_Z, progress.current)
    camera.position.x += (pointer.x * POINTER_DRIFT_X - camera.position.x) * CAMERA_FOLLOW
    camera.position.y += (CAMERA_HEIGHT + pointer.y * POINTER_DRIFT_Y - camera.position.y) * CAMERA_FOLLOW
    camera.position.z += (targetZ - camera.position.z) * CAMERA_DOLLY
    camera.lookAt(0, 0, 0)
  })
  return null
}

export type GalaxySceneProps = {
  active: boolean
  progress: RefObject<number>
}

export default function GalaxyScene({ active, progress }: GalaxySceneProps) {
  const colors = useThemeColors()
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme !== "light"

  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ position: [0, CAMERA_HEIGHT, CAMERA_START_Z], fov: 50 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={[colors.void]} />
      <fog attach="fog" args={[colors.void, FOG_NEAR, FOG_FAR]} />
      <Stars {...STARFIELD} saturation={0} fade />
      <GalaxyField colors={colors} progress={progress} additive={isDark} />
      <Sparkles {...CORE_SPARKLES} scale={CORE_SPARKLES_SCALE} color={colors.nebulaCore} />
      <CameraRig progress={progress} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={isDark ? BLOOM_INTENSITY.dark : BLOOM_INTENSITY.light} luminanceThreshold={0.12} luminanceSmoothing={0.3} />
        <ChromaticAberration offset={CHROMATIC_OFFSET} radialModulation={false} modulationOffset={0} />
        <Noise opacity={0.05} />
        <Vignette eskil={false} offset={0.24} darkness={isDark ? VIGNETTE_DARKNESS.dark : VIGNETTE_DARKNESS.light} />
      </EffectComposer>
    </Canvas>
  )
}
