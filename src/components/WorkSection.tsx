"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  X,
} from "lucide-react";
import { portfolioData, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";
import { ProjectVisual } from "./ProjectVisual";

const CATEGORIES: ProjectCategory[] = ["All", "Full-Stack", "Mobile", "IoT & Systems"];

interface WorkSectionProps {
  externalSelectedProjectId?: string | null;
  onClearExternalProject?: () => void;
}

export function WorkSection({
  externalSelectedProjectId,
  onClearExternalProject,
}: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!externalSelectedProjectId) return;
    const found = portfolioData.projects.find((p) => p.id === externalSelectedProjectId);
    if (found) {
      setSelectedProject(found);
      onClearExternalProject?.();
    }
  }, [externalSelectedProjectId, onClearExternalProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="relative">
      <SectionDivider index="02" label="SELECTED WORK" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
              02 / Selected Works & Case Studies
            </p>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#FAFAFA] leading-[1.08]">
              Featured <span className="font-serif italic text-[#FAFAFA]">case studies</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
              Full-stack web apps, mobile platforms, and off-grid IoT builds. Click any card to inspect the challenge, system architecture, and live links.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#111114] border border-white/[0.08] self-start lg:self-end"
          >
            {CATEGORIES.filter(
              (category) =>
                category === "All" ||
                portfolioData.projects.some((p) => p.category === category)
            ).map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? portfolioData.projects.length
                  : portfolioData.projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive ? "text-[#09090B]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {category}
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
        </div>

        {/* Bento / Spotlight Grid */}
        <motion.div
          layout
          className={
            filteredProjects.length === 1
              ? "grid grid-cols-1 gap-5 sm:gap-6"
              : "grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
          }
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isSpotlight = filteredProjects.length === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className={`group cursor-pointer rounded-2xl surface-card surface-card-hover overflow-hidden focus:outline-none focus:ring-2 focus:ring-emerald-400/50 ${
                    isSpotlight
                      ? "grid grid-cols-1 lg:grid-cols-12"
                      : "flex flex-col justify-between"
                  }`}
                >
                  {/* Visual Preview Thumbnail */}
                  <div
                    className={`relative overflow-hidden ${
                      isSpotlight
                        ? "lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/[0.07]"
                        : "border-b border-white/[0.07]"
                    }`}
                  >
                    <div className="h-full transition-transform duration-500 group-hover:scale-[1.02]">
                      <ProjectVisual project={project} compact={!isSpotlight} />
                    </div>
                  </div>

                  {/* Card Copy & Metadata */}
                  <div
                    className={`p-5 sm:p-7 flex-1 flex flex-col justify-between gap-5 ${
                      isSpotlight ? "lg:col-span-6" : ""
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] text-[#71717A] uppercase">
                          {project.role} • {project.year}
                        </span>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-emerald-500/15 border border-white/[0.1] hover:border-emerald-400/35 font-mono text-[10px] text-[#D4D4D8] hover:text-emerald-200 transition-colors"
                          >
                            Live
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A1A1AA] group-hover:text-emerald-300 transition-colors">
                            Inspect
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-serif italic text-2xl sm:text-3xl lg:text-[2.1rem] text-[#FAFAFA] tracking-tight group-hover:text-white transition-colors leading-tight">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] text-cyan-300/80 leading-snug">
                          {project.subtitle}
                        </p>
                      </div>

                      <p
                        className={`text-sm text-[#A1A1AA] leading-relaxed ${
                          isSpotlight ? "" : "line-clamp-3"
                        }`}
                      >
                        {project.summary}
                      </p>

                      {isSpotlight && (
                        <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2.5 pt-2">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] px-3 py-2.5"
                            >
                              <div className="font-mono text-[9px] tracking-[0.12em] text-[#71717A] uppercase">
                                {m.label}
                              </div>
                              <div className="mt-0.5 font-serif italic text-lg text-[#FAFAFA]">
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-[#A1A1AA]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto flex items-start sm:items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#111114] border border-white/[0.12] shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden my-4"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <div className="font-mono text-[11px] tracking-[0.16em] text-emerald-300/90 uppercase">
                    {selectedProject.index} • {selectedProject.category} • {selectedProject.year}
                  </div>
                  <h3
                    id="case-study-title"
                    className="font-serif italic text-3xl sm:text-4xl text-[#FAFAFA] leading-tight"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.05] border border-white/10 text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/25 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="max-h-[75vh] overflow-y-auto">
                {/* Preview Hero */}
                <div className="border-b border-white/[0.08]">
                  <ProjectVisual project={selectedProject} />
                </div>

                <div className="p-6 sm:p-7 space-y-7">
                  {/* Metrics Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-3.5"
                      >
                        <div className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                          {m.label}
                        </div>
                        <div className="mt-1 font-serif italic text-2xl sm:text-3xl text-[#FAFAFA]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Challenge vs Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-4 space-y-2">
                      <div className="font-mono text-[10px] tracking-[0.18em] text-amber-300/90 uppercase">
                        The Challenge
                      </div>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-4 space-y-2">
                      <div className="font-mono text-[10px] tracking-[0.18em] text-emerald-300/90 uppercase">
                        The Solution
                      </div>
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* System Architecture Highlights */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#FAFAFA] uppercase">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      System Architecture Highlights
                    </div>
                    <ul className="space-y-2">
                      {selectedProject.architecture.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#FAFAFA] uppercase">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      Key Features
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.07] px-3 py-2 text-xs text-[#E4E4E7]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Tags & Role */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] font-mono text-[10px] text-[#E4E4E7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[#71717A]">
                      Role: <span className="text-[#FAFAFA]">{selectedProject.role}</span>
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs font-semibold hover:bg-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Live Demo
                    </a>
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#18181D] border border-white/15 hover:border-white/30 text-[#FAFAFA] text-xs font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub Repository
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
