'use client'

import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import * as THREE from 'three'

function CameraRig() {
  const { camera, mouse } = useThree()
  useFrame(() => {
    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04
    camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.04
    ;(camera as THREE.PerspectiveCamera).lookAt(0, 0, 0)
  })
  return null
}

function Container({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.8}>
      <group position={position}>
        <mesh>
          <boxGeometry args={[2.2, 0.95, 0.75]} />
          <meshStandardMaterial color="#FF7A00" metalness={0.3} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2.2, 0.06, 0.75]} />
          <meshStandardMaterial color="#FF9B00" metalness={0.2} roughness={0.5} />
        </mesh>
        {([-0.8, -0.4, 0, 0.4, 0.8] as number[]).map((x, i) => (
          <mesh key={i} position={[x, 0, 0.38]}>
            <boxGeometry args={[0.04, 0.85, 0.02]} />
            <meshStandardMaterial color="#cc5500" />
          </mesh>
        ))}
        <mesh position={[0, -0.25, 0.38]}>
          <boxGeometry args={[0.9, 0.12, 0.01]} />
          <meshStandardMaterial color="rgba(0,0,0,0.6)" />
        </mesh>
      </group>
    </Float>
  )
}

function CargoBox({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.22
  })
  return (
    <Float speed={1.6} rotationIntensity={0} floatIntensity={1.2}>
      <group ref={ref} position={position}>
        <mesh>
          <boxGeometry args={[0.85, 0.85, 0.85]} />
          <meshStandardMaterial color="#c4882a" roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.43]}>
          <boxGeometry args={[0.85, 0.09, 0.01]} />
          <meshStandardMaterial color="#1A4FD6" />
        </mesh>
        <mesh position={[0, 0, 0.43]}>
          <boxGeometry args={[0.09, 0.85, 0.01]} />
          <meshStandardMaterial color="#1A4FD6" />
        </mesh>
        <mesh position={[0, 0.43, 0]}>
          <boxGeometry args={[0.85, 0.01, 0.09]} />
          <meshStandardMaterial color="#1A4FD6" />
        </mesh>
        <mesh position={[0, 0.43, 0]}>
          <boxGeometry args={[0.09, 0.01, 0.85]} />
          <meshStandardMaterial color="#1A4FD6" />
        </mesh>
      </group>
    </Float>
  )
}

function Globe({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.14
  })
  return (
    <Float speed={1.0} rotationIntensity={0} floatIntensity={0.9}>
      <group ref={ref} position={position}>
        <mesh>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshPhysicalMaterial
            color="#1A4FD6"
            transparent
            opacity={0.6}
            metalness={0.1}
            roughness={0.15}
            transmission={0.25}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.73, 10, 7]} />
          <meshBasicMaterial color="#4a8eff" wireframe transparent opacity={0.2} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.88, 14, 14]} />
          <meshBasicMaterial color="#1A4FD6" transparent opacity={0.055} side={THREE.BackSide} />
        </mesh>
      </group>
    </Float>
  )
}

function Padlock({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.0} rotationIntensity={0.3} floatIntensity={0.7}>
      <group position={position}>
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.62, 0.52, 0.3]} />
          <meshStandardMaterial color="#7a88b0" metalness={0.65} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.15, 0.16]}>
          <cylinderGeometry args={[0.065, 0.065, 0.04, 12]} />
          <meshStandardMaterial color="#111122" />
        </mesh>
        <mesh position={[0, 0.22, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.2, 0.046, 12, 20, Math.PI]} />
          <meshStandardMaterial color="#b0bcd8" metalness={0.7} roughness={0.22} />
        </mesh>
      </group>
    </Float>
  )
}

function Forklift({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={1.0}>
      <group position={position}>
        <mesh position={[0.3, 0, 0]}>
          <boxGeometry args={[0.82, 0.52, 0.52]} />
          <meshStandardMaterial color="#1A4FD6" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0.46, 0.36, 0]}>
          <boxGeometry args={[0.38, 0.2, 0.46]} />
          <meshStandardMaterial color="#0A2EB5" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[-0.25, 0.3, 0]}>
          <boxGeometry args={[0.1, 0.86, 0.1]} />
          <meshStandardMaterial color="#2255d6" metalness={0.35} roughness={0.5} />
        </mesh>
        <mesh position={[-0.49, -0.1, 0.11]}>
          <boxGeometry args={[0.36, 0.06, 0.08]} />
          <meshStandardMaterial color="#8899cc" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-0.49, -0.1, -0.11]}>
          <boxGeometry args={[0.36, 0.06, 0.08]} />
          <meshStandardMaterial color="#8899cc" metalness={0.5} roughness={0.4} />
        </mesh>
        {([[-0.1, -0.3], [0.5, -0.3]] as [number, number][]).map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.52, 16]} />
            <meshStandardMaterial color="#111122" metalness={0.2} roughness={0.8} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function FloatingScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.8], fov: 48 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight color="#1a2a5e" intensity={1.8} />
      <pointLight color="#FF7A00" position={[5, -3, 3]} intensity={80} />
      <pointLight color="#1A4FD6" position={[-5, 4, 2]} intensity={65} />
      <pointLight color="#ffffff" position={[0, 5, 4]} intensity={35} />
      <Environment preset="night" />

      <Container position={[-1.5,  1.4,  0]} />
      <CargoBox  position={[ 2.2,  0.3,  0]} />
      <Globe     position={[-2.2, -1.4,  0]} />
      <Padlock   position={[ 2.4,  2.0, -0.5]} />
      <Forklift  position={[ 1.2, -1.6,  0]} />

      <CameraRig />
    </Canvas>
  )
}
