import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
  useGLTF,
  useProgress,
  useTexture,
} from '@react-three/drei'
import * as THREE from 'three'
import { CAMERA_VIEWS, PAINT_BY_ID, PAINTS } from '../data/content'

const MODEL_URL = '/models/aeris-gt.glb'
const AO_URL = '/models/aeris-gt-ao.png'
const DRACO_PATH = '/draco/'

useGLTF.preload(MODEL_URL, DRACO_PATH)

const ACCENT = '#d6ff4b'

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={1.15}>
      <mesh scale={80}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#0b0d10" side={THREE.BackSide} />
      </mesh>
      {/* Overhead softbox */}
      <Lightformer
        form="rect"
        intensity={7}
        color="#ffffff"
        position={[0, 7, 0]}
        rotation-x={Math.PI / 2}
        scale={[12, 4.5, 1]}
      />
      {/* Cool left strip */}
      <Lightformer
        form="rect"
        intensity={5}
        color="#c9dcff"
        position={[-8, 2.8, -1]}
        scale={[11, 1.3, 1]}
      />
      {/* Warm right strip */}
      <Lightformer
        form="rect"
        intensity={7}
        color="#ffe8d0"
        position={[8.5, 2.4, 1.5]}
        scale={[9, 0.9, 1]}
      />
      {/* Front fill */}
      <Lightformer
        form="circle"
        intensity={4}
        color="#ffffff"
        position={[1.5, 2.6, -9]}
        scale={4.5}
      />
      {/* Low accent reflection */}
      <Lightformer
        form="rect"
        intensity={2.2}
        color={ACCENT}
        position={[0, 0.3, 9]}
        rotation-x={Math.PI / 2}
        scale={[10, 0.3, 1]}
      />
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#9fc4ff"
        position={[-9, 1.2, 7]}
        scale={[5, 0.5, 1]}
      />
    </Environment>
  )
}

function StageFloor({ compact = false }) {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.012} receiveShadow>
        <circleGeometry args={[240, 96]} />
        <MeshReflectorMaterial
          mirror={0.55}
          blur={[360, 120]}
          resolution={compact ? 256 : 512}
          mixBlur={0.85}
          mixStrength={compact ? 20 : 26}
          roughness={0.92}
          depthScale={1.15}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.5}
          color="#050607"
          metalness={0.22}
          envMapIntensity={0.35}
        />
      </mesh>
    </group>
  )
}

function StageRings() {
  const ticks = useRef()
  const tickData = useMemo(
    () =>
      Array.from({ length: 72 }, (_, i) => {
        const angle = (i / 72) * Math.PI * 2
        const major = i % 6 === 0
        const radius = 4.28
        return {
          angle,
          major,
          x: Math.sin(angle) * radius,
          z: Math.cos(angle) * radius,
        }
      }),
    [],
  )

  useFrame((_, delta) => {
    if (ticks.current) ticks.current.rotation.y += Math.min(delta, 0.05) * 0.018
  })

  return (
    <group position={[0, 0.002, 0]}>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[4.02, 4.036, 160]} />
        <meshBasicMaterial color="#f5f3ee" transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[4.66, 4.668, 160]} />
        <meshBasicMaterial color="#f5f3ee" transparent opacity={0.09} depthWrite={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[3.975, 4.06, 96, 1, 0.2, 1.25]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.95} depthWrite={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[3.975, 4.06, 96, 1, 3.5, 0.5]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <group ref={ticks}>
        {tickData.map((tick, index) => (
          <mesh
            key={index}
            position={[tick.x, 0, tick.z]}
            rotation={[0, tick.angle, 0]}
          >
            <boxGeometry args={[tick.major ? 0.035 : 0.018, 0.004, tick.major ? 0.24 : 0.11]} />
            <meshBasicMaterial
              color={tick.major ? ACCENT : '#f5f3ee'}
              transparent
              opacity={tick.major ? 0.8 : 0.26}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function CarModel({ paintId }) {
  const gltf = useGLTF(MODEL_URL, DRACO_PATH)
  const aoMap = useTexture(AO_URL)
  const car = useMemo(() => gltf.scene.clone(true), [gltf.scene])
  const activePaint = PAINT_BY_ID[paintId] ?? PAINTS[0]

  const materials = useMemo(() => {
    const paint = new THREE.MeshPhysicalMaterial({
      color: activePaint.hex,
      metalness: activePaint.metalness,
      roughness: activePaint.roughness,
      clearcoat: 1,
      clearcoatRoughness: 0.035,
      envMapIntensity: 1.15,
    })
    const rim = new THREE.MeshStandardMaterial({
      color: '#c4c9cf',
      metalness: 1,
      roughness: 0.2,
      envMapIntensity: 1.2,
    })
    const centre = new THREE.MeshStandardMaterial({
      color: '#14171a',
      metalness: 0.9,
      roughness: 0.28,
    })
    const brake = new THREE.MeshStandardMaterial({
      color: ACCENT,
      metalness: 0.55,
      roughness: 0.3,
    })
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      metalness: 0.15,
      roughness: 0.03,
      transmission: 1,
      thickness: 0.02,
      ior: 1.45,
      envMapIntensity: 1.25,
      transparent: true,
    })
    const rubber = new THREE.MeshStandardMaterial({
      color: '#0b0c0d',
      metalness: 0,
      roughness: 0.82,
    })
    return { paint, rim, centre, brake, glass, rubber }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const paintTarget = useMemo(() => new THREE.Color(activePaint.hex), [])

  useEffect(() => {
    paintTarget.set(activePaint.hex)
    materials.paint.metalness = activePaint.metalness
    materials.paint.roughness = activePaint.roughness
  }, [activePaint, materials, paintTarget])

  useEffect(() => {
    const rimNames = ['trim', 'rim_fl', 'rim_fr', 'rim_rl', 'rim_rr']
    car.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = false
      if (object.name === 'body') {
        object.material = materials.paint
      } else if (object.name === 'glass') {
        object.material = materials.glass
        object.castShadow = false
      } else if (rimNames.includes(object.name)) {
        object.material = materials.rim
      } else if (object.name === 'centre') {
        object.material = materials.centre
      } else if (object.name === 'brakes') {
        object.material = materials.brake
      } else if (object.name === 'tire') {
        object.material = materials.rubber
        object.castShadow = false
      }
    })
  }, [car, materials])

  useEffect(() => {
    if (aoMap) {
      aoMap.anisotropy = 8
      aoMap.needsUpdate = true
    }
  }, [aoMap])

  useFrame((_, delta) => {
    materials.paint.color.lerp(paintTarget, 1 - Math.exp(-Math.min(delta, 0.05) * 7))
  })

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose())
    },
    [materials],
  )

  return (
    <group>
      <primitive object={car} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.008, 0.02]} renderOrder={2}>
        <planeGeometry args={[0.655 * 4, 1.3 * 4]} />
        <meshBasicMaterial
          map={aoMap}
          blending={THREE.MultiplyBlending}
          toneMapped={false}
          transparent
          premultipliedAlpha
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[5, 8, -4]}
        intensity={2.3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-6, 4, 6]} intensity={0.9} color="#bcd2ff" />
      <spotLight
        position={[0, 6, 4]}
        angle={0.65}
        penumbra={1}
        intensity={140}
        distance={22}
        color={ACCENT}
      />
    </>
  )
}

/** Pulls the camera back on narrow (portrait / mobile) stages so the car always fits. */
function fitFactor(aspect) {
  return THREE.MathUtils.clamp(0.94 / Math.max(aspect, 0.2), 1.04, 1.8)
}

function CameraRig({ request, autoRotate, onInteract }) {
  const controls = useRef()
  const goalPosition = useRef(new THREE.Vector3())
  const goalTarget = useRef(new THREE.Vector3())
  const tweening = useRef(true)
  const [moving, setMoving] = useState(true)

  const view = CAMERA_VIEWS[request.view] ?? CAMERA_VIEWS.hero

  useEffect(() => {
    goalPosition.current.set(...view.position)
    goalTarget.current.set(...view.target)
    tweening.current = true
    setMoving(true)
  }, [request.nonce, view])

  const stopTween = () => {
    if (!tweening.current) return
    tweening.current = false
    setMoving(false)
  }

  useFrame((state, delta) => {
    const control = controls.current
    if (!control) return
    if (tweening.current) {
      const factor = fitFactor(state.camera.aspect)
      goalPosition.current.set(
        view.target[0] + (view.position[0] - view.target[0]) * factor,
        view.target[1] + (view.position[1] - view.target[1]) * factor,
        view.target[2] + (view.position[2] - view.target[2]) * factor,
      )
      goalTarget.current.set(...view.target)
      const k = 1 - Math.exp(-Math.min(delta, 0.05) * 4.4)
      state.camera.position.lerp(goalPosition.current, k)
      control.target.lerp(goalTarget.current, k)
      if (
        state.camera.position.distanceTo(goalPosition.current) < 0.035 &&
        control.target.distanceTo(goalTarget.current) < 0.02
      ) {
        state.camera.position.copy(goalPosition.current)
        control.target.copy(goalTarget.current)
        stopTween()
      }
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.55}
      zoomSpeed={0.6}
      minDistance={5.7}
      maxDistance={19}
      minPolarAngle={Math.PI * 0.17}
      maxPolarAngle={Math.PI * 0.495}
      autoRotate={autoRotate && !moving}
      autoRotateSpeed={0.55}
      onStart={() => {
        stopTween()
        onInteract?.()
      }}
    />
  )
}

function ShowroomLoader() {
  const { progress, active } = useProgress()
  const [loaded, setLoaded] = useState(progress >= 100)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (progress >= 100 && !active) {
      const readyTimer = window.setTimeout(() => setLoaded(true), 150)
      const hideTimer = window.setTimeout(() => setVisible(false), 950)
      return () => {
        window.clearTimeout(readyTimer)
        window.clearTimeout(hideTimer)
      }
    }
    return undefined
  }, [progress, active])

  if (!visible) return null

  const value = Math.min(100, Math.max(progress, 6))

  return (
    <div className={`showroom-loader ${loaded ? 'is-done' : ''}`} aria-hidden={loaded}>
      <div className="showroom-loader__inner">
        <div className="showroom-loader__row">
          <span className="showroom-loader__eyebrow">Preparing the studio</span>
          <span className="showroom-loader__num">{String(Math.round(progress)).padStart(3, '0')}%</span>
        </div>
        <div className="showroom-loader__bar">
          <span style={{ width: `${value}%` }} />
        </div>
      </div>
    </div>
  )
}

export default function CarShowroom({
  paintId = 'bianco',
  request,
  autoRotate = false,
  initialView = 'hero',
  onInteract,
  compact = false,
  hideLoader = false,
  className = '',
}) {
  const initial = CAMERA_VIEWS[initialView] ?? CAMERA_VIEWS.hero
  const activeRequest = request ?? { view: initialView, nonce: 0 }
  const rootRef = useRef(null)
  const [inView, setInView] = useState(true)

  // Pause the render loop while the stage is off-screen to keep scrolling smooth.
  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting))
      },
      { rootMargin: '140px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={rootRef} className={`showroom ${className}`.trim()}>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        shadows
        dpr={[1, compact ? 1.35 : 1.75]}
        camera={{ position: initial.position, fov: initial.fov, near: 0.1, far: 1000 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.02
          gl.outputColorSpace = THREE.SRGBColorSpace
        }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#07090a']} />
          <fog attach="fog" args={['#07090a', 13, 52]} />
          <StudioEnvironment />
          <CarModel paintId={paintId} />
          <StageFloor compact={compact} />
          <StageRings />
          <StudioLights />
          <CameraRig request={activeRequest} autoRotate={autoRotate} onInteract={onInteract} />
        </Suspense>
      </Canvas>
      {!hideLoader && <ShowroomLoader />}
    </div>
  )
}
