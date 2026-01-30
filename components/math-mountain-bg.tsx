"use client";

import dynamic from "next/dynamic";

const MathMountainBG = dynamic(
  () => import("./math-mountain-bg"),
  { ssr: false }
);

export default function MathBGWrapper() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none">
      <MathMountainBG />
    </div>
  );
}
