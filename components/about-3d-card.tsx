"use client";

import { motion } from "framer-motion";

export default function About3DCard() {
  return (
    <div className="flex justify-center px-4">
      <motion.div
        whileHover={{
          rotateX: 10,
          rotateY: -10,
          scale: 1.05,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 20,
        }}
        style={{
          perspective: "1400px",
          transformStyle: "preserve-3d",
        }}
        className="w-full max-w-5xl"
      >
        <div className="relative rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl p-14">
          
          {/* Glow layer */}
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-3xl" />

          <div style={{ transform: "translateZ(50px)" }}>
            <h2 className="mb-6 text-center text-4xl font-bold tracking-tight">
              About CampusPulse
            </h2>

            <p className="mb-6 text-center text-muted-foreground text-lg leading-relaxed">
              CampusPulse is your central hub for all campus activities. We bring
              together students, organizers, and faculty to create memorable
              experiences through hackathons, workshops, cultural events, and
              sports competitions.
            </p>

            <p className="text-center text-muted-foreground text-lg">
              Our mission is to foster a vibrant campus community where every
              student has the opportunity to learn, grow, and showcase their
              talents.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
