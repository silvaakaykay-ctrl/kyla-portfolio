"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  Shield,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { portfolioData, TechCategory, TechItem } from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";

interface TechStackSectionProps {
  onOpenProject: (projectId: string) => void;
}

const categoryIconMap: Record<TechCategory, React.ReactNode> = {
  "Core Stack": <Layers className="w-3.5 h-3.5" />,
  "Frontend & Motion": <LayoutGrid className="w-3.5 h-3.5" />,
  "Backend & Database": <Database className="w-3.5 h-3.5" />,
  "AI, Vision & Systems": <Cpu className="w-3.5 h-3.5" />,
  "Design & DevOps": <Wrench className="w-3.5 h-3.5" />,
};

const proficiencyColors: Record<TechItem["proficiency"], string> = {
  Primary: "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
  Production: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
  Applied: "text-amber-300 border-amber-400/25 bg-amber-500/10",
  Toolkit: "text-[#A1A1AA] border-white/10 bg-white/[0.04]",
};

export function TechStackSection({ onOpenProject }: TechStackSectionProps) {
  const [activeTab, setActiveTab] = useState<TechCategory>("Core Stack");
  const [inspectedTech, setInspectedTech] = useState<TechItem | null>(null);

  const items = useMemo(
    () => portfolioData.techStack.filter((t) => t.category === activeTab),
    [activeTab]
  );

  const marqueeItems = useMemo(
    () => [...portfolioData.techStack, ...portfolioData.techStack],
    []
  );

  const relatedProjects = useMemo(() => {
    if (!inspectedTech) return [];
    return portfolioData.projects.filter((p) =>
      inspectedTech.projectIds.includes(p.id)
    );
  }, [inspectedTech]);

  return (
    <section id="stack" className="relative">
      <SectionDivider index="03" label="TECH STACK" />

      {/* Minimal Monochrome Tech Ribbon Marquee */}
      <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[#0B0B0E]/70 py-4 mb-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09090B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09090B] to-transparent z-10" />
        <div className="flex w-max animate-marquee gap-4">
          {marqueeItems.map((tech, i) => (
            <div
              key={`${tech.id}-${i}`}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#111114] border border-white/[0.07] shrink-0"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.07] font-mono text-[10px] font-semibold text-[#FAFAFA]">
                {tech.glyph}
              </span>
              <span className="font-mono text-xs text-[#A1A1AA] whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
              03 / Tech Stack & Ecosystem
            </p>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#FAFAFA] leading-[1.08]">
              Tools & <span className="font-serif italic">technologies</span> I build with
            </h2>
          </div>
          <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
            Switch disciplines to explore architectural context and inspect verified projects using each tool.
          </p>
        </div>

        {/* Interactive Category Tabs with layoutId */}
        <div
          role="tablist"
          aria-label="Tech stack categories"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {portfolioData.techCategories.map((category) => {
            const isActive = activeTab === category;
            const count = portfolioData.techStack.filter(
              (t) => t.category === category
            ).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                  isActive
                    ? "text-[#09090B] border-transparent"
                    : "text-[#A1A1AA] border-white/[0.08] bg-[#111114] hover:text-[#FAFAFA] hover:border-white/20"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tech-tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {categoryIconMap[category]}
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#09090B]/60" : "text-[#71717A]"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Tech Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {items.map((tech, idx) => (
              <motion.button
                key={tech.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                onClick={() => setInspectedTech(tech)}
                className="group text-left rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between gap-5 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.1] font-mono text-xs font-semibold text-[#FAFAFA] group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10 group-hover:text-emerald-200 transition-colors">
                      {tech.glyph}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#71717A] group-hover:text-[#FAFAFA] transition-colors">
                      Inspect
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                      {tech.tag}
                    </div>
                    <h3 className="mt-1 text-lg font-medium text-[#FAFAFA] tracking-tight">
                      {tech.name}
                    </h3>
                    <div className="mt-1 font-mono text-[11px] text-cyan-300/80">
                      {tech.versionOrRole}
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed">
                    {tech.context}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] ${proficiencyColors[tech.proficiency]}`}
                  >
                    {tech.proficiency}
                  </span>
                  {tech.projectIds.length > 0 ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-300/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {tech.projectIds.length === 1
                        ? `Used in ${
                            portfolioData.projects.find((p) => p.id === tech.projectIds[0])
                              ?.title ?? "Project"
                          }`
                        : `${tech.projectIds.length} live projects`}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-[#71717A]">
                      BSIT Skillset
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Tech Inspection Modal */}
      <AnimatePresence>
        {inspectedTech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedTech(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md p-4 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${inspectedTech.name} details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#111114] border border-white/[0.12] p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-400/30 font-mono text-sm font-semibold text-emerald-200">
                    {inspectedTech.glyph}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                      {inspectedTech.category} • {inspectedTech.tag}
                    </div>
                    <h3 className="text-xl font-medium text-[#FAFAFA]">{inspectedTech.name}</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedTech(null)}
                  className="h-8 w-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA]"
                  aria-label="Close tech modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-4 space-y-2">
                <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300">
                  <Terminal className="w-3.5 h-3.5" />
                  {inspectedTech.versionOrRole}
                </div>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{inspectedTech.context}</p>
              </div>

              {relatedProjects.length > 0 ? (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    <Shield className="w-3.5 h-3.5 text-emerald-400" />
                    Verified Projects Using {inspectedTech.name}
                  </div>
                  <div className="space-y-2 max-h-[42vh] overflow-y-auto pr-1">
                    {relatedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          setInspectedTech(null);
                          onOpenProject(project.id);
                        }}
                        className="w-full flex items-center justify-between gap-3 rounded-xl bg-[#0B0B0E] hover:bg-white/[0.05] border border-white/[0.08] px-4 py-3 text-left transition-colors"
                      >
                        <div>
                          <div className="font-mono text-[10px] text-[#71717A]">
                            {project.index} • {project.year} • {project.category}
                          </div>
                          <div className="text-sm font-medium text-[#FAFAFA] mt-0.5">
                            {project.title}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-emerald-300 uppercase">
                      Broader BSIT Skillset • {inspectedTech.proficiency}
                    </div>
                    <p className="text-xs text-[#A1A1AA] mt-1">
                      Part of my core web &amp; systems toolkit used across coursework, UI experiments, and this portfolio.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
