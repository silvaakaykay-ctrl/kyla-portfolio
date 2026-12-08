"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const duration = 1850;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic with slight dramatic pacing near 100
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsExiting(true);
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!isExiting) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 700);
    return () => clearTimeout(timer);
  }, [isExiting, onComplete]);

  const words = portfolioData.preloaderWords;
  const wordIndex = progress < 38 ? 0 : progress < 76 ? 1 : 2;
  const formattedCounter = String(progress).padStart(3, "0");

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] px-6 py-7 sm:px-12 sm:py-10 select-none overflow-hidden"
          aria-label="Loading portfolio"
        >
          {/* Subtle architectural grid */}
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-[0.16em]">
            <div className="flex items-center gap-3 text-[#A1A1AA]">
              <span className="text-[#FAFAFA]">PORTFOLIO</span>
              <span className="text-white/20">•</span>
              <span>{portfolioData.personal.name}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsExiting(true)}
              className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors uppercase"
            >
              Skip
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Center Cycling Editorial Word */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto">
            <div className="h-20 sm:h-24 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[wordIndex]}
                  initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif italic text-5xl sm:text-7xl tracking-tight text-[#FAFAFA]"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-2 font-mono text-[11px] tracking-[0.22em] text-[#71717A] uppercase">
              {portfolioData.personal.tagline}
            </p>
          </div>

          {/* Bottom Counter & Progress Hairline */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="block font-mono text-[10px] sm:text-xs tracking-[0.2em] text-[#71717A] uppercase">
                  Loading Interactive Experience
                </span>
                <span className="block font-mono text-[10px] text-emerald-400/80">
                  SYS.INIT // {progress === 100 ? "READY" : "MOUNTING MODULES"}
                </span>
              </div>
              <div className="font-mono text-6xl sm:text-8xl leading-none font-light tracking-tighter text-[#FAFAFA] tabular-nums">
                {formattedCounter}
              </div>
            </div>

            <div className="relative h-px w-full bg-white/[0.08] overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400/70 via-cyan-300 to-[#FAFAFA]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
