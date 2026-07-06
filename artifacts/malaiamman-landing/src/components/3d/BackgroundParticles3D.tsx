// Heavy 3D component — dynamically imported only when WebGL is available
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

const PARTICLE_COUNT = typeof window !== "undefined" && window.innerWidth < 768 ? 300 : 600;

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  // Fixed positions — don't mutate per-frame, just rotate the whole group
  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return arr;
  }, []);

  // Cheap: rotate the whole Points object — no per-particle updates
  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#FFB800"
        size={0.06}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export default function BackgroundParticles3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        dpr={[1, 1]}
      >
        <PerformanceMonitor>
          <Suspense fallback={null}>
            <ParticleField />
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
