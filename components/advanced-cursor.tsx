"use client";

import { useEffect, useState } from "react";

export default function AdvancedCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    let raf: number;

    const follow = () => {
      setRing((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      raf = requestAnimationFrame(follow);
    };

    follow();
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  return (
    <>
      {/* INNER DOT */}
      <div
        style={{
          position: "fixed",
          left: pos.x - 3,
          top: pos.y - 3,
          width: 6,
          height:6,
          borderRadius: "50%",
          background: "#00aa1a",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow: "0 0 12px #3b82f6",
        }}
      />

      {/* OUTER RING */}
      <div
        style={{
          position: "fixed",
          left: ring.x - 18,
          top: ring.y - 18,
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "3px solid rgb(207, 5, 5)",
          pointerEvents: "none",
          zIndex: 99998,
          boxShadow: "0 0 30px rgba(0, 172, 69, 0.6)",
        }}
      />
    </>
  );
}
