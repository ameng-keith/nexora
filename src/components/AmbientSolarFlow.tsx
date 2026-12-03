"use client";

import { motion } from "motion/react";

export default function AmbientSolarFlow() {
  return (
    <>
      {/* === Background Layer: Warm Sunlight Sweeping Behind Cards === */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      >
        {/* 1. Primary Slanted Sunlight Beam (East -> Zenith -> West, No Sun Disc) */}
        <motion.div
          className="absolute -top-[15vh] left-0 w-[65vw] max-w-[900px] h-[110vh] rounded-[100%] blur-[110px] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(255, 208, 128, 0.42) 0%, rgba(245, 158, 11, 0.28) 38%, rgba(194, 65, 12, 0.12) 68%, transparent 100%)",
          }}
          animate={{
            x: ["-35vw", "-8vw", "18vw", "45vw", "72vw"],
            y: ["28vh", "4vh", "-10vh", "6vh", "32vh"],
            rotate: [-28, -14, 0, 14, 28],
            scale: [0.9, 1.05, 1.15, 1.05, 0.9],
            opacity: [0.35, 0.85, 1, 0.85, 0.3],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        />

        {/* 2. Secondary Broad Warm Horizon Glow (Golden-Amber Atmospheric Wash) */}
        <motion.div
          className="absolute -top-[10vh] left-0 w-[95vw] max-w-[1300px] h-[55vh] rounded-[100%] blur-[140px] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(251, 191, 36, 0.28) 0%, rgba(234, 88, 12, 0.16) 50%, transparent 100%)",
          }}
          animate={{
            x: ["-40vw", "-12vw", "10vw", "35vw", "60vw"],
            y: ["55vh", "18vh", "-5vh", "20vh", "58vh"],
            opacity: [0.3, 0.75, 0.9, 0.75, 0.25],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.25, 0.5, 0.75, 1],
            delay: 0.8,
          }}
        />
      </div>

      {/* === Subtle Foreground Light Spill (Gossamer Sunlight Veil over UI) === */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-20 pointer-events-none overflow-hidden select-none mix-blend-screen"
      >
        <motion.div
          className="absolute -top-[20vh] left-0 w-[55vw] max-w-[780px] h-[95vh] rounded-[100%] blur-[120px] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(255, 224, 160, 0.14) 0%, rgba(245, 158, 11, 0.07) 50%, transparent 100%)",
          }}
          animate={{
            x: ["-35vw", "-8vw", "18vw", "45vw", "72vw"],
            y: ["24vh", "0vh", "-12vh", "2vh", "28vh"],
            rotate: [-28, -14, 0, 14, 28],
            opacity: [0.3, 0.85, 1, 0.85, 0.3],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        />
      </div>
    </>
  );
}
