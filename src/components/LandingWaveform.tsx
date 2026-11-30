"use client";

import React from "react";
import { motion } from "framer-motion";

export function LandingWaveform({ active = true }: { active?: boolean }) {
  const bars = [0.35, 0.7, 0.5, 0.95, 0.6, 0.85, 0.4, 0.75, 0.9, 0.55, 0.65, 0.35];

  return (
    <div className="flex items-center justify-center gap-1.5 h-10" aria-hidden="true">
      {bars.map((height, idx) => (
        <motion.span
          key={idx}
          className="w-1.5 rounded-full bg-gradient-to-t from-teal-500 to-cyan-400"
          animate={
            active
              ? {
                  height: [
                    `${Math.round(height * 16)}px`,
                    `${Math.round(height * 38)}px`,
                    `${Math.round(height * 18)}px`,
                  ],
                }
              : { height: "8px" }
          }
          transition={{
            duration: 1.1 + (idx % 4) * 0.18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: idx * 0.08,
          }}
        />
      ))}
    </div>
  );
}
