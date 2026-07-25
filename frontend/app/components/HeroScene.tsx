'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function HandFigure() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.25;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
    }
  });

  const particles = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 6;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 4, 6]} intensity={1.2} />
      <directionalLight position={[-4, -2, -4]} intensity={0.3} color="#F97316" />

      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[0.7, 1.3, 0.4]} />
        <meshStandardMaterial color="#a3a3a3" roughness={0.5} metalness={0.2} />
      </mesh>

      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.95, 1.1, 0.5]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.25} />
      </mesh>

      <mesh position={[-0.55, 0.35, 0.15]} rotation={[0, 0, 0.55]}>
        <capsuleGeometry args={[0.09, 0.55, 4, 8]} />
        <meshStandardMaterial color="#e5e5e5" roughness={0.45} metalness={0.2} />
      </mesh>

      <mesh position={[-0.3, 0.9, 0]}>
        <capsuleGeometry args={[0.08, 0.75, 4, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.25} />
      </mesh>

      <mesh position={[-0.02, 1.05, 0]}>
        <capsuleGeometry args={[0.085, 0.85, 4, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.25} />
      </mesh>

      <mesh position={[0.26, 0.9, 0]}>
        <capsuleGeometry args={[0.08, 0.72, 4, 8]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.42} metalness={0.22} />
      </mesh>

      <mesh position={[0.5, 0.7, 0]}>
        <capsuleGeometry args={[0.07, 0.55, 4, 8]} />
        <meshStandardMaterial color="#d4d4d4" roughness={0.45} metalness={0.2} />
      </mesh>

      <points geometry={particles}>
        <pointsMaterial size={0.025} color="#ffffff" transparent opacity={0.5} sizeAttenuation />
      </points>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <HandFigure />
    </Canvas>
  );
}
