"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const CHARS = [
  "0", "1", "∑", "π", "∞", "λ", "μ", "θ",
  "x", "y", "{", "}", "<", ">", "/", "*", "+"
];

export default function AsciiBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const count = 120;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.innerText = CHARS[Math.floor(Math.random() * CHARS.length)];

      const size = Math.random() * 14 + 12;

      span.style.position = "absolute";
      span.style.left = Math.random() * 100 + "%";
      span.style.top = Math.random() * 100 + "%";
      span.style.fontSize = size + "px";
      span.style.opacity = (Math.random() * 0.4 + 0.15).toString();
      span.style.animationDuration = Math.random() * 20 + 10 + "s";

      span.className =
        theme === "dark"
          ? "ascii-char ascii-dark"
          : "ascii-char ascii-light";

      container.appendChild(span);
    }
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none"
    />
  );
}
