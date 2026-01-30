"use client";

export default function MountainBG() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,              // 🔥 IMPORTANT (negative nahi)
        pointerEvents: "none",
      }}
    >
      {/* SKY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, #020617 0%, #020617 60%, #000000 100%)",
        }}
      />

      {/* FAR MOUNTAINS */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "45%",
        }}
      >
        <path
          fill="#0f172a"
          d="M0,256L120,224L240,256L360,192L480,224L600,160L720,192L840,160L960,224L1080,192L1200,224L1320,192L1440,224L1440,320L0,320Z"
        />
      </svg>

      {/* MID MOUNTAINS */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "35%",
        }}
      >
        <path
          fill="#020617"
          d="M0,288L160,240L320,288L480,224L640,256L800,208L960,256L1120,224L1280,256L1440,224L1440,320L0,320Z"
        />
      </svg>

      {/* NEAR MOUNTAINS */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "25%",
        }}
      >
        <path
          fill="#000000"
          d="M0,320L240,256L480,320L720,224L960,320L1200,256L1440,320Z"
        />
      </svg>
    </div>
  );
}
