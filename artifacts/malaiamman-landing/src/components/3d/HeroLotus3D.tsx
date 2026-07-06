// Heavy 3D component — dynamically imported only when WebGL is available
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Center, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

function LotusMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const petalCount = 10; // reduced from 12

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#FFB800",
    emissive: "#FF6B00",
    emissiveIntensity: 0.2,
    roughness: 0.2,
    metalness: 0.8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  }), []);

  const innerMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#FF6B00",
    emissive: "#DC2626",
    emissiveIntensity: 0.4,
    roughness: 0.3,
    metalness: 0.6,
    side: THREE.DoubleSide,
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.03;
    groupRef.current.scale.setScalar(scale);
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = (i / petalCount) * Math.PI * 2;
        return (
          <group key={`outer-${i}`} rotation={[0, angle, 0]}>
            <mesh position={[0, 0, 1.2]} rotation={[-0.3, 0, 0]} material={material}>
              <coneGeometry args={[0.5, 2.5, 4]} />
            </mesh>
          </group>
        );
      })}
      {Array.from({ length: petalCount }).map((_, i) => {
        const angle = ((i + 0.5) / petalCount) * Math.PI * 2;
        return (
          <group key={`inner-${i}`} rotation={[0, angle, 0]}>
            <mesh position={[0, 0.5, 0.8]} rotation={[-0.6, 0, 0]} material={innerMaterial}>
              <coneGeometry args={[0.4, 2, 4]} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.6, 0.2, 0.5, 12]} />
        <meshStandardMaterial color="#FFB800" roughness={0.8} metalness={0.2} />
      </mesh>
      <pointLight color="#FFB800" intensity={2} distance={5} position={[0, 1, 0]} />
    </group>
  );
}

export default function HeroLotus3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 md:opacity-60" style={{ touchAction: "none" }}>
      <Canvas
        camera={{ position: [0, 3, 6], fov: 45 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        frameloop="always"
        dpr={[1, 1.5]}
      >
        <PerformanceMonitor>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#FFB800" />
          <directionalLight position={[-10, 5, -5]} intensity={0.5} color="#DC2626" />
          <Suspense fallback={null}>
            <Center>
              <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <LotusMesh />
              </Float>
            </Center>
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
