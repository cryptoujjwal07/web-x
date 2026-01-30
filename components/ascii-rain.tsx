"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const CHARS =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ∑πλ∞<>/{}[]#@$";

export default function AsciiRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    function draw() {
      ctx.fillStyle =
        theme === "dark"
          ? "rgba(0,0,0,0.08)"
          : "rgba(255,255,255,0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle =
        theme === "dark"
          ? "rgba(56,189,248,0.8)"
          : "rgba(15,23,42,0.25)";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS.charAt(
          Math.floor(Math.random() * CHARS.length)
        );
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (
          drops[i] * fontSize > canvas.height &&
          Math.random() > 0.975
        ) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 40);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 pointer-events-none"
    />
  );
}
