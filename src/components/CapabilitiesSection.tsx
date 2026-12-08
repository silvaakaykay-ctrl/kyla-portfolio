"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Cpu, Globe, ShieldCheck, Sparkles } from "lucide-react";
import { CapabilityItem, portfolioData } from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";

interface CapabilitiesSectionProps {
  onOpenProject: (projectId: string) => void;
}

const capabilityIcons = [
  <Globe key="web" className="w-5 h-5" />,
  <Sparkles key="ui" className="w-5 h-5" />,
  <ShieldCheck key="sec" className="w-5 h-5" />,
  <Cpu key="iot" className="w-5 h-5" />,
];

const accentGlow: Record<CapabilityItem["accent"], { spot: string; border: string; text: string }> = {
  emerald: {
    spot: "rgba(52, 211, 153, 0.16)",
    border: "group-hover:border-emerald-400/35",
    text: "text-emerald-300",
  },
  cyan: {
    spot: "rgba(34, 211, 238, 0.16)",
    border: "group-hover:border-cyan-400/35",
    text: "text-cyan-300",
  },
  violet: {
    spot: "rgba(167, 139, 250, 0.16)",
    border: "group-hover:border-violet-400/35",
    text: "text-violet-300",
  },
  amber: {
    spot: "rgba(251, 191, 36, 0.16)",
    border: "group-hover:border-amber-400/35",
    text: "text-amber-300",
  },
};

function CapabilityCard({
  item,
  icon,
  onOpenProject,
}: {
  item: CapabilityItem;
  icon: React.ReactNode;
  onOpenProject: (id: string) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const accent = accentGlow[item.accent];
  const proofProject = portfolioData.projects.find((p) => p.id === item.featuredProjectId);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative rounded-2xl surface-card p-6 sm:p-7 overflow-hidden transition-all duration-300 flex flex-col justify-between gap-6 ${accent.border}`}
    >
      {/* Dynamic Cursor Border/Surface Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${mousePos.x}% ${mousePos.y}%, ${accent.spot}, transparent 68%)`,
        }}
      />

      <div className="relative z-10 space-y-5">
        {/* Top Row: Index + Icon */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.2em] text-[#71717A]">
            {item.index} / CAPABILITY
          </span>
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] ${accent.text}`}
          >
            {icon}
          </div>
        </div>

        {/* Title + Description */}
        <div className="space-y-2.5">
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#FAFAFA]">
            {item.title.replace(item.italicWord, "")}
            <span className="font-serif italic text-[1.15em] font-normal">
              {item.italicWord}
            </span>
          </h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">{item.description}</p>
        </div>

        {/* Deliverables */}
        <ul className="space-y-2 pt-1">
          {item.deliverables.map((del) => (
            <li key={del} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D4D4D8]">
              <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${accent.text}`} />
              <span>{del}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Tags + Proof Link */}
      <div className="relative z-10 pt-4 border-t border-white/[0.07] space-y-3.5">
        <div className="flex flex-wrap gap-1.5">
          {item.shortTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-[#A1A1AA]"
            >
              {tag}
            </span>
          ))}
        </div>

        {proofProject && (
          <button
            type="button"
            onClick={() => onOpenProject(proofProject.id)}
            className="w-full flex items-center justify-between gap-2 rounded-xl bg-[#0B0B0E] hover:bg-white/[0.05] border border-white/[0.08] px-3.5 py-2.5 text-left transition-colors"
          >
            <div>
              <span className="block font-mono text-[9px] tracking-[0.16em] text-[#71717A] uppercase">
                Featured Proof • {proofProject.year}
              </span>
              <span className="text-xs font-medium text-[#FAFAFA]">{proofProject.title}</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-[#FAFAFA]" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function CapabilitiesSection({ onOpenProject }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="relative">
      <SectionDivider index="04" label="WHAT I DO" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
              04 / Expertise & Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#FAFAFA] leading-[1.08]">
              How I bring <span className="font-serif italic">ideas</span> to life
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111114] border border-white/[0.1] hover:border-white/25 font-mono text-xs text-[#FAFAFA] self-start md:self-end transition-colors"
          >
            Discuss a project
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portfolioData.capabilities.map((cap, idx) => (
            <CapabilityCard
              key={cap.index}
              item={cap}
              icon={capabilityIcons[idx]}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
