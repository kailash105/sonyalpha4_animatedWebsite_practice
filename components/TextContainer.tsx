"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface BeatProps {
  children: React.ReactNode;
  start: number;
  end: number;
  align?: "left" | "center" | "right";
}

const Beat = ({ children, start, end, align = "center" }: BeatProps) => {
  const { scrollYProgress } = useScroll();

  // Opacity: [start, start+0.1, end-0.1, end] -> [0, 1, 1, 0]
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.1, end - 0.1, end],
    [0, 1, 1, 0]
  );

  // Y Motion: Enter 20->0, Exit 0->-20
  const y = useTransform(
    scrollYProgress,
    [start, start + 0.1, end - 0.1, end],
    [20, 0, 0, -20]
  );

  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center px-8 md:px-20 pointer-events-none ${alignClass}`}
    >
      {children}
    </motion.div>
  );
};

export default function TextContainer() {
  return (
    <div className="relative z-10 w-full h-full">
      {/* Beat A: 0% -> 20% */}
      <Beat start={0} end={0.2} align="center">
        <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white/90 mb-4">
          BEYOND BASIC
        </h1>
        <p className="text-xl md:text-2xl text-white/60">
          Sony Alpha 7 IV. The new baseline for full-frame.
        </p>
        <div className="absolute bottom-10 animate-pulse text-white/40 text-sm">
          Scroll to Explore
        </div>
      </Beat>

      {/* Beat B: 25% -> 45% */}
      <Beat start={0.25} end={0.45} align="left">
        <h2 className="text-4xl md:text-6xl font-semibold text-white/90 mb-4">
          33MP EXMOR R™
        </h2>
        <p className="text-lg md:text-xl text-white/60 max-w-lg">
          New back-illuminated CMOS sensor. Incredible detail. Wide dynamic range.
        </p>
      </Beat>

      {/* Beat C: 50% -> 70% */}
      <Beat start={0.5} end={0.7} align="right">
        <h2 className="text-4xl md:text-6xl font-semibold text-white/90 mb-4">
          REAL-TIME EYE AF
        </h2>
        <p className="text-lg md:text-xl text-white/60 max-w-lg">
          Humans, animals, birds. Tenacious tracking powered by BIONZ XR™.
        </p>
      </Beat>

      {/* Beat D: 75% -> 95% */}
      <Beat start={0.75} end={0.95} align="center">
        <h2 className="text-5xl md:text-7xl font-bold text-white/90 mb-8">
          HYBRID POWER
        </h2>
        <p className="text-xl text-white/60 mb-8">
          4K 60p video. 10-bit 4:2:2. The perfect tool for any creator.
        </p>
        <button className="pointer-events-auto px-8 py-3 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform">
          Order a7 IV
        </button>
      </Beat>
    </div>
  );
}
