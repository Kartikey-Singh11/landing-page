'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type Shape = 'hexagon' | 'triangle';

type ParticleData = {
  shape: Shape;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: THREE.Color;
  speed: number;
  drift: [number, number, number];
};

const PARTICLE_COUNT = 38;

function makeGeometry(shape: Shape) {
  if (shape === 'hexagon') {
    return new THREE.CircleGeometry(1, 6);
  }
  return new THREE.TetrahedronGeometry(1, 0);
}

function Particles() {
  const groupRef = useRef<THREE.Group>(null);
  const meshes = useRef<THREE.Mesh[]>([]);

  const particles = useMemo<ParticleData[]>(() => {
    const arr: ParticleData[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const isGold = Math.random() > 0.55;
      arr.push({
        shape: Math.random() > 0.5 ? 'hexagon' : 'triangle',
        position: [
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 6 - 2,
        ],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ],
        scale: 0.15 + Math.random() * 0.35,
        color: new THREE.Color(
          isGold ? '#c9a84c' : '#00b4d8',
        ),
        speed: 0.1 + Math.random() * 0.3,
        drift: [
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.1,
        ],
      });
    }
    return arr;
  }, []);

  const geometries = useMemo(
    () => ({
      hexagon: makeGeometry('hexagon'),
      triangle: makeGeometry('triangle'),
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.02;
    const t = state.clock.elapsedTime;
    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = particles[i];
      mesh.rotation.x += delta * p.speed * 0.5;
      mesh.rotation.y += delta * p.speed * 0.7;
      mesh.position.x = p.position[0] + Math.sin(t * p.speed + i) * 0.6;
      mesh.position.y = p.position[1] + Math.cos(t * p.speed * 0.8 + i) * 0.5;
      mesh.position.z = p.position[2] + p.drift[2] * Math.sin(t * 0.2 + i);
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshes.current[i] = el;
          }}
          position={p.position}
          rotation={p.rotation}
          scale={p.scale}
        >
          <primitive
            object={p.shape === 'hexagon' ? geometries.hexagon : geometries.triangle}
            attach="geometry"
          />
          <meshStandardMaterial
            color={p.color}
            transparent
            opacity={0.55}
            emissive={p.color}
            emissiveIntensity={0.6}
            roughness={0.4}
            metalness={0.7}
            wireframe={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#00b4d8" />
      <pointLight position={[-10, -10, 5]} intensity={0.6} color="#c9a84c" />
      <Particles />
    </>
  );
}

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
