"use client";

import { motion } from "framer-motion";

export default function IntroScreen({ onFinish }: { onFinish: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.5, duration: 0.8 }}
      onAnimationComplete={onFinish}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-white">
          Campus<span className="text-blue-500">Pulse</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-gray-400 tracking-widest"
        >
          COLLEGE • TECH • EVENTS
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
