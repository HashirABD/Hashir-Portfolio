"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function PolishedChromeKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const isPortrait = viewport.aspect < 1.15;
  const isMobile = viewport.width < 5.2;

  // Responsive position & scale:
  // Desktop Widescreen:
  // - 1.8x bigger (~540px tall at 1080p, camera z 5.0, scale 0.55)
  // - Horizontal centre at 74% of width (+viewport.width * 0.24)
  // - Vertical centre at 52% of hero height from top (-viewport.height * 0.02)
  // - Fully visible inside hero with >= 6% empty space on every side
  // Tablet Portrait (e.g. 768px):
  // - Compact scale (0.32), centered lower (-0.16 height) below text
  // Mobile (< 768px):
  // - Unchanged fallback coordinates
  const posX = isPortrait ? 0 : isMobile ? viewport.width * 0.14 : viewport.width * 0.24;
  const posY = isPortrait ? -viewport.height * 0.16 : isMobile ? -viewport.height * 0.22 : -viewport.height * 0.02;
  const meshScale = isPortrait ? 0.32 : isMobile ? 0.68 : 0.55;

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth continuous slow rotation
    targetRotation.current.x += delta * 0.2;
    targetRotation.current.y += delta * 0.26;

    // Gentle reaction to mouse movement
    const mouseX = state.pointer.x * 0.35;
    const mouseY = state.pointer.y * 0.35;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotation.current.x + mouseY,
      0.06
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotation.current.y + mouseX,
      0.06
    );

    // Limit position shift to at most 1% so the knot stays firmly within safe margins
    const maxShiftX = isMobile ? 0 : viewport.width * 0.01;
    const maxShiftY = isMobile ? 0 : viewport.height * 0.01;
    const targetX = posX + state.pointer.x * maxShiftX;
    const targetY = posY + state.pointer.y * maxShiftY;

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.05
    );
  });

  return (
    <mesh ref={meshRef} position={[posX, posY, 0]} scale={meshScale}>
      <torusKnotGeometry args={[1.35, 0.42, 240, 40, 2, 3]} />
      <meshPhysicalMaterial
        color="#DCE0E6"
        metalness={0.88}
        roughness={0.18}
        clearcoat={0.4}
        clearcoatRoughness={0.1}
        reflectivity={0.9}
        envMapIntensity={1.8}
      />
    </mesh>
  );
}

export default function ThreeHeroCanvas() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5.0], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
      >
        {/* Ambient & Key Studio Lighting */}
        <ambientLight intensity={1.5} color="#ffffff" />
        <directionalLight position={[10, 10, 8]} intensity={3.5} color="#ffffff" />
        <directionalLight position={[-10, -5, 6]} intensity={2.0} color="#f0f2f5" />
        <pointLight position={[5, 6, 4]} intensity={3.0} color="#ffffff" distance={20} />

        {/* Subtle warm amber rim light */}
        <directionalLight position={[-8, 6, -6]} intensity={2.2} color="#E8B04B" />
        <pointLight position={[6, -4, -4]} intensity={2.0} color="#E8B04B" distance={15} />

        {/* Bright Studio Environment for crisp chrome reflections */}
        <Suspense fallback={null}>
          <Environment preset="studio" />
        </Suspense>

        <PolishedChromeKnot />
      </Canvas>
    </div>
  );
}
