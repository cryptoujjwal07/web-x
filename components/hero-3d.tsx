"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Shape({ position, color }: any) {
  return (
    <Float speed={1.2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh position={position}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3DBG() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 4, 4]} intensity={1.2} />

      <Shape position={[-2, 0, 0]} color="#6366f1" />
      <Shape position={[2, -1, -1]} color="#a855f7" />
      <Shape position={[0, 1.5, -2]} color="#ec4899" />
    </Canvas>
  );
}
