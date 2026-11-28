"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

// Safe error boundary for the environment map if offline or network fails on mobile
class EnvironmentErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("Environment preset failed to load, falling back to studio lights:", err);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function PolishedChromeKnot() {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport, size } = useThree();
  const [reducedMotion, setReducedMotion] = useState(false);

  // prefers-reduced-motion only stops rotation and mouse reaction, does NOT hide the shape
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024 && viewport.aspect < 1.15;

  // Responsive position & scale:
  // Desktop Widescreen:
  // - 1.8x bigger (~540px tall at 1080p, camera z 5.0, scale 0.55)
  // - Horizontal centre at 74% of width (+viewport.width * 0.24)
  // - Vertical centre at 52% of hero height from top (-viewport.height * 0.02)
  // - Fully visible inside hero with >= 6% empty space on every side
  // Tablet Portrait (e.g. 768px):
  // - Compact scale (0.32), centered lower (-0.16 height) below text
  // Mobile (< 768px):
  // - Placed in the empty area between paragraph card and FEATURED PROJECTS label
  // - Horizontally centered (posX = 0)
  // - Scaled to ~38% of the screen width
  // - Does not sit behind project pills or overlap the FEATURED PROJECTS label
  const mobileScale = (0.38 * viewport.width) / 3.54;
  const posX = isMobile ? 0 : isTablet ? 0 : viewport.width * 0.24;
  const posY = isMobile ? -viewport.height * 0.05 : isTablet ? -viewport.height * 0.16 : -viewport.height * 0.02;
  const meshScale = isMobile ? mobileScale : isTablet ? 0.32 : 0.55;

  // Lighter geometry on screens under 768px (40% fewer segments) for smooth mobile performance
  const geometryArgs: [number, number, number, number, number, number] = isMobile
    ? [1.35, 0.42, 144, 24, 2, 3]
    : [1.35, 0.42, 240, 40, 2, 3];

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (!reducedMotion) {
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
    }
  });

  return (
    <mesh ref={meshRef} position={[posX, posY, 0]} scale={meshScale}>
      <torusKnotGeometry args={geometryArgs} />
      <meshPhysicalMaterial
        color="#C9CCD1"
        metalness={1.0}
        roughness={0.2}
        clearcoat={0.3}
        clearcoatRoughness={0.1}
        reflectivity={0.9}
        envMapIntensity={isMobile ? 2.6 : 1.8}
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
        {/* Ambient & Key Studio Lighting - brightly lights knot even without HDR download */}
        <ambientLight intensity={2.2} color="#ffffff" />
        <directionalLight position={[10, 10, 8]} intensity={4.2} color="#ffffff" />
        <directionalLight position={[-10, -5, 6]} intensity={2.8} color="#f0f2f5" />
        <pointLight position={[0, 0, 5]} intensity={2.5} color="#ffffff" distance={20} />
        <pointLight position={[5, 6, 4]} intensity={3.0} color="#ffffff" distance={20} />

        {/* Subtle warm amber rim light */}
        <directionalLight position={[-8, 6, -6]} intensity={2.5} color="#E8B04B" />
        <pointLight position={[6, -4, -4]} intensity={2.0} color="#E8B04B" distance={15} />

        {/* Bright Studio Environment with safe fallback */}
        <EnvironmentErrorBoundary>
          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>
        </EnvironmentErrorBoundary>

        <PolishedChromeKnot />
      </Canvas>
    </div>
  );
}
