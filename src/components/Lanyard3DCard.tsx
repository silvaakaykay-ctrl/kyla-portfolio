"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { RotateCw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const LanyardScene = dynamic(() => import("./LanyardScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center">
      <div className="font-mono text-[11px] tracking-[0.18em] text-[#71717A] animate-pulse uppercase">
        Initializing 3D Badge...
      </div>
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SpringTiltFallbackCard({
  flipped,
  onToggleFlip,
}: {
  flipped: boolean;
  onToggleFlip: () => void;
}) {
  const { personal } = portfolioData;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });
  const rotateY = useTransform(springX, [-120, 120], [-22, 22]);
  const rotateX = useTransform(springY, [-120, 120], [18, -18]);

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center py-6">
      {/* Lanyard Strap Graphic */}
      <div className="w-6 h-16 bg-gradient-to-b from-[#1F1F26] to-[#131318] border-x border-white/10 flex justify-center">
        <div className="w-px h-full bg-emerald-400/50" />
      </div>
      <div className="w-8 h-3 rounded-full bg-zinc-300/80 border border-white/40 -mt-1 z-10 shadow-md" />

      <motion.div
        drag
        dragConstraints={{ left: -45, right: 45, top: -25, bottom: 25 }}
        dragElastic={0.4}
        onDrag={(_, info) => {
          x.set(info.offset.x);
          y.set(info.offset.y);
        }}
        onDragEnd={() => {
          x.set(0);
          y.set(0);
        }}
        onClick={onToggleFlip}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative -mt-1 w-[245px] h-[360px] cursor-grab active:cursor-grabbing"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {/* Front Face */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#17171D] to-[#0B0B0E] border border-white/[0.14] p-5 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between font-mono text-[9px] text-[#A1A1AA]">
              <span>DEV PASS // 2026</span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                ACTIVE
              </span>
            </div>

            <div className="relative rounded-xl bg-[#111116] border border-white/[0.08] h-36 overflow-hidden flex flex-col items-center justify-end">
              {personal.portraitImage ? (
                <img
                  src={personal.portraitImage}
                  alt={personal.name}
                  className="h-[118%] w-full object-cover object-top grayscale contrast-125"
                />
              ) : (
                <div className="my-auto h-20 w-20 rounded-full border border-emerald-400/35 bg-white/[0.03] flex items-center justify-center font-serif italic text-4xl text-[#FAFAFA]">
                  {personal.monogram}
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#111116] to-transparent" />
              <span className="absolute bottom-1.5 right-2.5 font-mono text-[8px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                {personal.handle}
              </span>
            </div>

            <div className="space-y-1">
              <div className="font-serif italic text-2xl text-[#FAFAFA]">{personal.name}</div>
              <div className="font-mono text-[10px] text-emerald-300">
                FULL-STACK DEVELOPER • BSIT
              </div>
              <div className="text-[11px] text-[#A1A1AA]">Davao del Sur State College</div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
              <div className="font-mono text-[9px] text-[#71717A]">
                <div>ID // {personal.idCard.idNumber}</div>
                <div className="text-cyan-300 mt-0.5">{personal.idCard.clearance}</div>
              </div>
              <div className="grid grid-cols-4 gap-0.5 p-1 rounded bg-[#FAFAFA]">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 ${
                      (i * 7 + 3) % 3 !== 0 ? "bg-[#09090B]" : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Back Face */}
          <div
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#14141A] to-[#09090B] border border-white/[0.14] p-5 flex flex-col items-center justify-between text-center shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
          >
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#71717A] uppercase">
              VERIFIED CREDENTIAL • REVERSE
            </span>

            <div className="h-24 w-24 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center font-mono text-2xl font-bold text-[#FAFAFA] shadow-[0_0_40px_rgba(34,211,238,0.18)]">
              {personal.monogram}
            </div>

            <div className="space-y-1.5">
              <div className="font-serif italic text-2xl text-[#FAFAFA]">{personal.name}</div>
              <div className="font-mono text-[10px] text-[#A1A1AA]">
                {personal.idCard.department}
              </div>
              <div className="font-mono text-[10px] text-emerald-300">{personal.email}</div>
            </div>

            <div className="w-full pt-3 border-t border-white/[0.08] font-mono text-[9px] text-[#71717A]">
              {personal.idCard.qrCodeSeed}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Lanyard3DCard() {
  const [flipped, setFlipped] = useState(false);
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebglReady(Boolean(gl));
    } catch {
      setWebglReady(false);
    }
  }, []);

  const fallbackUI = (
    <SpringTiltFallbackCard
      flipped={flipped}
      onToggleFlip={() => setFlipped((prev) => !prev)}
    />
  );

  return (
    <div className="relative h-[470px] sm:h-[510px] w-full rounded-2xl bg-[#0C0C0F] border border-white/[0.08] overflow-hidden flex flex-col justify-between">
      {/* Subtle Ambient Backdrop */}
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-45" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[90px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.35) 0%, rgba(34,211,238,0.2) 55%, transparent 80%)",
        }}
      />

      {/* Top Overlay Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
          INTERACTIVE 3D PASS // {flipped ? "BACK" : "FRONT"}
        </span>
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] font-mono text-[10px] text-[#FAFAFA] transition-colors"
        >
          <RotateCw className="w-3 h-3 text-emerald-400" />
          Flip
        </button>
      </div>

      {/* 3D Canvas or Spring-Physics Fallback */}
      <div className="relative z-10 flex-1 min-h-0">
        {webglReady === null ? (
          <div className="h-full w-full flex items-center justify-center font-mono text-[11px] text-[#71717A]">
            Loading ID Pass...
          </div>
        ) : webglReady ? (
          <WebGLErrorBoundary fallback={fallbackUI}>
            <LanyardScene
              flipped={flipped}
              onToggleFlip={() => setFlipped((prev) => !prev)}
            />
          </WebGLErrorBoundary>
        ) : (
          fallbackUI
        )}
      </div>

      {/* Bottom Interactive Hint */}
      <div className="relative z-10 px-4 pb-3.5 flex items-center justify-between font-mono text-[10px] text-[#71717A]">
        <span>Drag to swing • Click card to flip</span>
        <span className="text-emerald-400/80">{portfolioData.personal.handle}</span>
      </div>
    </div>
  );
}
