'use client';

import { useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  float t = uTime * 0.02;
  vec2 uv = vUv * 400.0;
  float grain = random(uv + t);
  float dither = step(0.5, random(floor(uv * 0.5) + t));
  float noise = mix(grain, dither, 0.4);
  gl_FragColor = vec4(vec3(1.0), noise * 0.10);
}
`;

function GrainPlane() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader,
        fragmentShader,
      }),
    []
  );

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export function GrainOverlay() {
  return (
    <Canvas
      gl={{ alpha: true, antialias: false, premultipliedAlpha: false }}
      frameloop="always"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
      }}
      dpr={1}
    >
      <OrthographicCamera makeDefault left={-1} right={1} top={1} bottom={-1} near={0.1} far={10} position={[0, 0, 1]} />
      <GrainPlane />
    </Canvas>
  );
}
