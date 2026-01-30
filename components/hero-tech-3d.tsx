"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

/* ================= PARTICLES ================= */

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(3000 * 3);
    for (let i = 0; i < arr.length; i++) {
      arr[i] = (Math.random() - 0.5) * 40;
    }
    return arr;
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0006;
      pointsRef.current.rotation.x += 0.0003;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#4f8cff"
        size={0.06}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

/* ================= GRID ================= */

function FloatingGrid() {
  const gridRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (gridRef.current) {
      gridRef.current.rotation.x += 0.0005;
      gridRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <mesh ref={gridRef} rotation={[Math.PI / 2.5, 0, 0]}>
      <planeGeometry args={[80, 80, 40, 40]} />
      <meshBasicMaterial
        wireframe
        color="#2a6fff"
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

/* ================= MAIN BG ================= */

export default function HeroTech3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.4} />
      <Particles />
      <FloatingGrid />
    </Canvas>
  );
}
