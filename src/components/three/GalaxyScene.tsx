import { useEffect, useMemo, useRef, type RefObject } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useTheme } from "next-themes"
import {
  BlendFunction,
  BloomEffect,
  ChromaticAberrationEffect,
  EffectComposer,
  EffectPass,
  NoiseEffect,
  RenderPass,
  VignetteEffect,
} from "postprocessing"
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  HalfFloatType,
  MathUtils,
  NormalBlending,
  Vector2,
  type Points,
  type PointsMaterial,
} from "three"
import { useThemeColors, type ThemeColors } from "@/shared/hooks/use-theme-colors"

const GALAXY_SEED = 20_211_202
const STAR_SEED = 513_710
const SPARK_SEED = 2_021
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
const STAR_COUNT = 2600
const STAR_INNER_RADIUS = 60
const STAR_DEPTH = 40
const STAR_POINT_SIZE = 0.55
const STAR_DRIFT = 0.006
const SPARK_COUNT = 120
const SPARK_SPREAD = { x: 10, y: 2, z: 10 } as const
const SPARK_POINT_SIZE = 0.09
const SPARK_PULSE_SPEED = 1.6
const SPARK_OPACITY = { min: 0.35, max: 0.85 } as const
const FOG_NEAR = 12
const FOG_FAR = 46
const BLOOM_INTENSITY = { dark: 1.25, light: 0.4 } as const
const BLOOM_THRESHOLD = 0.12
const BLOOM_SMOOTHING = 0.3
const NOISE_OPACITY = 0.05
const VIGNETTE_OFFSET = 0.24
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

function createStarGeometry(): BufferGeometry {
  const random = seededRandom(STAR_SEED)
  const positions = new Float32Array(STAR_COUNT * 3)
  for (let index = 0; index < STAR_COUNT; index += 1) {
    const radius = STAR_INNER_RADIUS + random() * STAR_DEPTH
    const theta = random() * Math.PI * 2
    const phi = Math.acos(2 * random() - 1)
    const offset = index * 3
    positions[offset] = radius * Math.sin(phi) * Math.cos(theta)
    positions[offset + 1] = radius * Math.cos(phi)
    positions[offset + 2] = radius * Math.sin(phi) * Math.sin(theta)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  return geometry
}

function createSparkGeometry(): BufferGeometry {
  const random = seededRandom(SPARK_SEED)
  const positions = new Float32Array(SPARK_COUNT * 3)
  for (let index = 0; index < SPARK_COUNT; index += 1) {
    const offset = index * 3
    positions[offset] = (random() - 0.5) * SPARK_SPREAD.x
    positions[offset + 1] = (random() - 0.5) * SPARK_SPREAD.y
    positions[offset + 2] = (random() - 0.5) * SPARK_SPREAD.z
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  return geometry
}

function StarField({ color }: { color: string }) {
  const pointsRef = useRef<Points>(null)
  const geometry = useMemo(createStarGeometry, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    const points = pointsRef.current
    if (points !== null) {
      points.rotation.y += delta * STAR_DRIFT
    }
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial color={color} size={STAR_POINT_SIZE} sizeAttenuation transparent depthWrite={false} fog={false} toneMapped={false} />
    </points>
  )
}

function CoreSparks({ color }: { color: string }) {
  const materialRef = useRef<PointsMaterial>(null)
  const geometry = useMemo(createSparkGeometry, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((state) => {
    const material = materialRef.current
    if (material !== null) {
      const pulse = (Math.sin(state.clock.elapsedTime * SPARK_PULSE_SPEED) + 1) / 2
      material.opacity = MathUtils.lerp(SPARK_OPACITY.min, SPARK_OPACITY.max, pulse)
    }
  })

  return (
    <points geometry={geometry} position={GALAXY_POSITION}>
      <pointsMaterial
        ref={materialRef}
        color={color}
        size={SPARK_POINT_SIZE}
        sizeAttenuation
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

function PostEffects({ isDark }: { isDark: boolean }) {
  const { gl, scene, camera, size } = useThree()
  const composer = useMemo(() => {
    const effectComposer = new EffectComposer(gl, { frameBufferType: HalfFloatType })
    const noise = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY })
    noise.blendMode.opacity.value = NOISE_OPACITY
    effectComposer.addPass(new RenderPass(scene, camera))
    effectComposer.addPass(
      new EffectPass(
        camera,
        new BloomEffect({
          mipmapBlur: true,
          intensity: isDark ? BLOOM_INTENSITY.dark : BLOOM_INTENSITY.light,
          luminanceThreshold: BLOOM_THRESHOLD,
          luminanceSmoothing: BLOOM_SMOOTHING,
        }),
        new ChromaticAberrationEffect({ offset: CHROMATIC_OFFSET, radialModulation: false, modulationOffset: 0 }),
        noise,
        new VignetteEffect({ offset: VIGNETTE_OFFSET, darkness: isDark ? VIGNETTE_DARKNESS.dark : VIGNETTE_DARKNESS.light }),
      ),
    )
    return effectComposer
  }, [gl, scene, camera, isDark])

  useEffect(() => {
    composer.setSize(size.width, size.height)
  }, [composer, size.width, size.height])

  useEffect(() => () => composer.dispose(), [composer])

  useFrame((_, delta) => {
    composer.render(delta)
  }, 1)

  return null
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
      <StarField color={colors.star} />
      <GalaxyField colors={colors} progress={progress} additive={isDark} />
      <CoreSparks color={colors.nebulaCore} />
      <CameraRig progress={progress} />
      <PostEffects isDark={isDark} />
    </Canvas>
  )
}
