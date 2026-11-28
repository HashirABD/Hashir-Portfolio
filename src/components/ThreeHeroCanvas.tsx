"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function PolishedChromeKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth continuous slow rotation
    targetRotation.current.x += delta * 0.2;
    targetRotation.current.y += delta * 0.26;

    // Gentle reaction to mouse movement
    const mouseX = state.pointer.x * 0.4;
    const mouseY = state.pointer.y * 0.4;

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
  });

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]} scale={1.15}>
        <torusKnotGeometry args={[1.35, 0.42, 240, 40, 2, 3]} />
        <meshPhysicalMaterial
          color="#C9CCD1"
          metalness={1.0}
          roughness={0.15}
          clearcoat={0.3}
          clearcoatRoughness={0.1}
          envMapIntensity={2.4}
          reflectivity={1.0}
        />
      </mesh>
    </Float>
  );
}

export default function ThreeHeroCanvas() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "auto" }}
      >
        {/* Bright Studio Environment for crisp, high-visibility chrome reflections */}
        <Environment preset="studio" />

        {/* Ambient & Key Studio Lighting */}
        <ambientLight intensity={1.2} color="#ffffff" />
        <directionalLight position={[10, 10, 8]} intensity={3.2} color="#ffffff" />
        <directionalLight position={[-10, -5, 6]} intensity={1.8} color="#f0f2f5" />
        <pointLight position={[5, 6, 4]} intensity={2.5} color="#ffffff" distance={20} />

        {/* Subtle warm amber rim light */}
        <directionalLight position={[-8, 6, -6]} intensity={1.8} color="#E8B04B" />
        <pointLight position={[6, -4, -4]} intensity={1.6} color="#E8B04B" distance={15} />

        <PolishedChromeKnot />
      </Canvas>
    </div>
  );
}
