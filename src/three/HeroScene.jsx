import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Environment,
  ContactShadows,
} from '@react-three/drei'
import * as THREE from 'three'

/* ---------------- Floating Scissors ---------------- */
function Scissors(props) {
  const group = useRef()

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.25
    group.current.rotation.z = Math.sin(Date.now() * 0.0006) * 0.08
  })

  const goldMaterial = (
    <meshStandardMaterial
      color="#d4af37"
      metalness={1}
      roughness={0.18}
      envMapIntensity={1.4}
    />
  )

  return (
    <group {...props} ref={group}>
      {/* Blade A */}
      <group rotation={[0, 0, 0.35]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.07, 1.1, 0.04]} />
          {goldMaterial}
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[0, 0, -0.5]}>
          <torusGeometry args={[0.28, 0.07, 16, 32]} />
          {goldMaterial}
        </mesh>
      </group>
      {/* Blade B */}
      <group rotation={[0, 0, -0.35]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.07, 1.1, 0.04]} />
          {goldMaterial}
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[0.28, 0.07, 16, 32]} />
          {goldMaterial}
        </mesh>
      </group>
      {/* Pivot */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 24]} />
        {goldMaterial}
      </mesh>
    </group>
  )
}

/* ---------------- Hair Dryer ---------------- */
function HairDryer(props) {
  const group = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    group.current.position.y = props.position[1] + Math.sin(t * 0.8) * 0.18
    group.current.rotation.z = Math.sin(t * 0.5) * 0.12
    group.current.rotation.y += 0.0025
  })

  return (
    <group {...props} ref={group}>
      {/* Body */}
      <mesh rotation={[0, 0, Math.PI / 2.4]}>
        <cylinderGeometry args={[0.26, 0.32, 1.1, 32]} />
        <meshStandardMaterial color="#1c1a17" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Nozzle */}
      <mesh position={[0.7, 0.42, 0]} rotation={[0, 0, Math.PI / 2.4]}>
        <cylinderGeometry args={[0.16, 0.28, 0.5, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
      </mesh>
      {/* Handle */}
      <mesh position={[-0.45, -0.65, 0]} rotation={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.16, 0.2, 0.9, 32]} />
        <meshStandardMaterial color="#1c1a17" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Gold ring accent */}
      <mesh position={[0.05, 0.18, 0]} rotation={[0, 0, Math.PI / 2.4]}>
        <torusGeometry args={[0.33, 0.025, 16, 32]} />
        <meshStandardMaterial color="#f3d57a" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  )
}

/* ---------------- Barber Pole ---------------- */
function BarberPole(props) {
  const group = useRef()
  const stripeRef = useRef()

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.18
    if (stripeRef.current) stripeRef.current.rotation.y -= delta * 1.4
  })

  return (
    <group {...props} ref={group}>
      {/* Glass cylinder */}
      <mesh>
        <cylinderGeometry args={[0.32, 0.32, 1.6, 32]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.18} roughness={0.05} metalness={0} />
      </mesh>
      {/* Spiral stripes (rotating) */}
      <group ref={stripeRef}>
        {[...Array(10)].map((_, i) => (
          <mesh key={i} position={[0, -0.7 + i * 0.16, 0]} rotation={[0, (i * Math.PI) / 3, 0]}>
            <torusGeometry args={[0.33, 0.05, 8, 24, Math.PI]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#e0413a' : '#f5f1e8'}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
      {/* Caps */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.16, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.15} />
      </mesh>
    </group>
  )
}

/* ---------------- Shampoo Bottle ---------------- */
function ShampooBottle(props) {
  const group = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    group.current.rotation.y += 0.003
    group.current.position.y = props.position[1] + Math.sin(t * 0.9 + 2) * 0.14
  })

  return (
    <group {...props} ref={group}>
      {/* Bottle body */}
      <mesh>
        <cylinderGeometry args={[0.32, 0.36, 1.3, 32]} />
        <MeshDistortMaterial
          color="#0d0d0d"
          metalness={0.9}
          roughness={0.08}
          distort={0.04}
          speed={1}
          envMapIntensity={1.6}
        />
      </mesh>
      {/* Shoulder */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.16, 0.32, 0.22, 32]} />
        <meshStandardMaterial color="#0d0d0d" metalness={0.9} roughness={0.08} />
      </mesh>
      {/* Cap */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.165, 0.18, 0.32, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.1} />
      </mesh>
      {/* Label band */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.365, 0.365, 0.42, 32]} />
        <meshStandardMaterial color="#f3d57a" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

/* ---------------- Floating geometric spheres (background decoration) ---------------- */
function FloatingSpheres() {
  const spheres = useMemo(
    () => [
      { pos: [-4.2, 1.5, -3], scale: 0.5, color: '#d4af37', speed: 1.2 },
      { pos: [4.5, -1.2, -4], scale: 0.8, color: '#7a6a3a', speed: 0.8 },
      { pos: [3.2, 2.4, -2], scale: 0.35, color: '#f3d57a', speed: 1.6 },
      { pos: [-3.6, -2, -2.5], scale: 0.6, color: '#2a2620', speed: 1.0 },
      { pos: [0, 3.2, -5], scale: 0.45, color: '#d4af37', speed: 1.4 },
      { pos: [-5, 0, -6], scale: 0.7, color: '#1c1a17', speed: 0.6 },
    ],
    []
  )

  return (
    <>
      {spheres.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={0.6} floatIntensity={1.4}>
          <mesh position={s.pos} scale={s.scale}>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color={s.color}
              metalness={0.7}
              roughness={0.25}
              wireframe={i % 2 === 1}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

/* ---------------- Gold Particle System ---------------- */
function GoldParticles() {
  return (
    <Sparkles
      count={120}
      scale={[12, 8, 8]}
      size={2.5}
      speed={0.25}
      opacity={0.7}
      color="#f3d57a"
      noise={1}
    />
  )
}

/* ---------------- Scene wrapper ---------------- */
function SceneContent({ mouse }) {
  const rig = useRef()

  useFrame(() => {
    if (!rig.current) return
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, mouse.x * 0.3, 0.04)
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, mouse.y * 0.15, 0.04)
  })

  return (
    <group ref={rig}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#fff3d6" />
      <pointLight position={[-4, -2, 2]} intensity={1.2} color="#d4af37" />

      <Environment preset="city" />

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
        <Scissors position={[2.6, 0.6, 0]} scale={1.15} />
      </Float>

      <HairDryer position={[-2.8, -0.4, -1]} scale={1.1} />

      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.8}>
        <BarberPole position={[3.4, -1.6, -2]} scale={0.85} />
      </Float>

      <ShampooBottle position={[-3.2, 1.6, -1.5]} scale={1} />

      <FloatingSpheres />
      <GoldParticles />

      <ContactShadows position={[0, -3, 0]} opacity={0.35} scale={14} blur={2.6} far={4} color="#000000" />
    </group>
  )
}

export default function HeroScene({ mouse }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <SceneContent mouse={mouse} />
    </Canvas>
  )
}
