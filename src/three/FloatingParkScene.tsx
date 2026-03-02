import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Html } from '@react-three/drei'

type FloatingParkSceneProps = {
  className?: string
}

const ParkIslands = () => {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.8, 0.25, 2.8]} />
          <meshStandardMaterial
            color="#020617"
            metalness={0.35}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.45, 0.7]}>
          <torusKnotGeometry args={[0.35, 0.12, 120, 16]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#f97316"
            emissiveIntensity={0.9}
            roughness={0.18}
          />
        </mesh>

        <mesh position={[-0.9, 0.3, -0.5]}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#22c1c3"
            metalness={0.55}
            roughness={0.22}
          />
        </mesh>

        <mesh position={[1, 0.34, -0.3]}>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshStandardMaterial
            color="#e5e7eb"
            metalness={0.2}
            roughness={0.3}
          />
        </mesh>
      </Float>
    </group>
  )
}

export const FloatingParkScene = ({ className }: FloatingParkSceneProps) => {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [3, 2.2, 4.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 3]} intensity={1.4} />
        <spotLight
          position={[-3, 5, -2]}
          angle={0.6}
          penumbra={0.5}
          intensity={0.9}
        />

        <Suspense
          fallback={
            <Html center style={{ color: '#e5e7eb', fontSize: 12 }}>
              Entering Astro World...
            </Html>
          }
        >
          <ParkIslands />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.6}
          enableDamping
          dampingFactor={0.08}
          maxPolarAngle={Math.PI / 2.1}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  )
}

