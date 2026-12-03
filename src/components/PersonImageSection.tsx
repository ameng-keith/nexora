"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { imageVariants } from "@/lib/animation/variants";
import { personImage } from "@/lib/constants/siteContent";

export default function PersonImageSection() {
  return (
    <motion.div
      className="w-full lg:w-[40%] bg-[#08090D] border border-white/10 rounded-[20px] overflow-hidden min-h-[340px] md:min-h-[380px] lg:h-auto relative flex flex-col justify-between p-5 md:p-6 group"
      variants={imageVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Subtle ambient radial glow behind the core */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.12),transparent_65%)] pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-75" />

      {/* Top HUD Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-foreground/45">
        <span>01 // Core</span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300/90">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Lab Active
        </span>
      </div>

      {/* Centered Black Hole Emblem with Orbital Framing */}
      <div className="relative z-10 flex items-center justify-center my-4 flex-1">
        <div className="relative w-44 h-44 md:w-52 md:h-52 flex items-center justify-center">
          {/* Faint outer orbital ring */}
          <div className="absolute inset-0 rounded-full border border-amber-400/15 group-hover:border-amber-400/35 group-hover:scale-105 transition-all duration-500" />
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden transition-transform duration-500 group-hover:scale-105">
            <Image
              src={personImage.src}
              alt={personImage.alt}
              fill
              sizes="(max-width: 768px) 160px, 192px"
              priority
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bottom Studio Identity & Focus Tags */}
      <div className="relative z-10 flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold tracking-wide text-foreground/90">
            枢光 · NEXORA
          </span>
          <span className="text-[11px] font-mono text-foreground/40">EST. 2026</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["AI Systems", "Interactive", "Next-Gen"].map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-foreground/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
