"use client";

import React from "react";

interface SectionDividerProps {
  index: string;
  label: string;
}

export function SectionDivider({ index, label }: SectionDividerProps) {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-8">
      <div className="relative flex items-center gap-4">
        <div className="relative flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-white/10">
          <div className="absolute right-12 top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
        </div>
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-white/[0.08] shadow-[0_0_24px_rgba(0,0,0,0.6)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
            <span className="text-[#FAFAFA]">{index}</span> / {label}
          </span>
        </div>
      </div>
    </div>
  );
}
