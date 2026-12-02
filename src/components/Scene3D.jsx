
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  MeshDistortMaterial,
  ContactShadows,
  Environment
} from '@react-three/drei';
import * as THREE from 'three';

function AnimatedOrb() {
  const group = useRef(null);
  const sphere = useRef(null);
  const ring = useRef(null);

  const targetPosition = new THREE.Vector3();
  const targetScale = new THREE.Vector3();

  useFrame((state, delta) => {
    if (!group.current || !sphere.current || !ring.current) return;

    // Get overall page scroll progress
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
      ? window.scrollY / scrollableHeight
      : 0;

    // Scroll-based movement
    const scrollRotation = progress * Math.PI * 3;

    // Rotate the object
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      scrollRotation + state.pointer.x * 0.2,
      3,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      progress * Math.PI * 1.5 + state.pointer.y * 0.15,
      3,
      delta
    );

    // Change position as the user scrolls
    targetPosition.set(
      Math.sin(progress * Math.PI * 2) * 0.35,
      Math.cos(progress * Math.PI * 2) * 0.35,
      0
    );

    group.current.position.lerp(
      targetPosition,
      1 - Math.exp(-3 * delta)
    );

    // Scale changes throughout the page
    const scale = 1 - progress * 0.22;

    targetScale.setScalar(scale);

    group.current.scale.lerp(
      targetScale,
      1 - Math.exp(-3 * delta)
    );

    // Rotate orbit ring independently
    ring.current.rotation.z += delta * (0.3 + progress);

    // Subtle sphere animation
    sphere.current.rotation.y += delta * 0.12;
  });

  return (
    <Float
      speed={1.3}
      rotationIntensity={0.15}
      floatIntensity={0.3}
    >
      <group ref={group}>

        {/* Main sphere */}
        <mesh ref={sphere}>
          <icosahedronGeometry args={[1.05, 5]} />

          <MeshDistortMaterial
            color="#9180ed"
            roughness={0.17}
            metalness={0.4}
            distort={0.2}
            speed={1.5}
          />
        </mesh>

        {/* Orbit ring */}
        <mesh
          ref={ring}
          rotation={[1.1, 0.3, 0.4]}
        >
          <torusGeometry args={[1.4, 0.018, 16, 120]} />

          <meshStandardMaterial
            color="#c5b9ff"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Floating accent */}
        <mesh position={[1.3, 0.7, 0.2]}>
          <sphereGeometry args={[0.08, 32, 32]} />

          <meshStandardMaterial
            color="#7969db"
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>

      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-container">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={2}
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={2}
          color="#b6a5ff"
        />

        <AnimatedOrb />

        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.18}
          scale={4}
          blur={2.5}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
