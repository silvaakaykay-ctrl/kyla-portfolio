"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  GraduationCap,
  MapPin,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";
import { Lanyard3DCard } from "./Lanyard3DCard";

export function AboutSection() {
  const { personal, stats, timeline } = portfolioData;
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);

  const currentItem = timeline[activeTimelineIdx];

  return (
    <section id="about" className="relative">
      <SectionDivider index="01" label="ABOUT & HIGHLIGHTS" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12 space-y-12">
        {/* Top Row: Bio + 2x2 Bento Stats on Left, 3D Lanyard ID Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 2x2 Bento Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.index}
                  className="rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    <span>
                      {stat.index} • {stat.label}
                    </span>
                  </div>
                  <div>
                    <div className="font-serif italic text-4xl sm:text-5xl text-[#FAFAFA] leading-none">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-xs sm:text-sm font-medium text-[#E4E4E7]">
                      {stat.sublabel}
                    </div>
                    <p className="mt-1 text-[11px] text-[#71717A] leading-snug">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bio Card */}
            <div className="rounded-2xl surface-card p-6 sm:p-7 space-y-5">
              <div className="space-y-2">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#71717A] uppercase">
                  01 / About & Career Highlights
                </p>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#FAFAFA] leading-[1.12]">
                  Crafting systems with{" "}
                  <span className="font-serif italic">clarity</span> & motion
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
                {personal.aboutExtended}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs font-semibold hover:bg-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Interactive Resume / CV
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#18181D] border border-white/[0.1] hover:border-white/25 text-xs text-[#FAFAFA] transition-colors"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                </a>
                <span className="font-mono text-[11px] text-[#71717A] ml-auto hidden sm:inline">
                  {personal.email}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive 3D Lanyard ID Card */}
          <div className="lg:col-span-5">
            <Lanyard3DCard />
          </div>
        </div>

        {/* Interactive Education, Research & Community Timeline */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#A1A1AA] uppercase">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Education, Research & Community Timeline</span>
            </div>

            {/* Step Selector Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {timeline.map((item, idx) => {
                const active = idx === activeTimelineIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTimelineIdx(idx)}
                    className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-all border ${
                      active
                        ? "bg-[#FAFAFA] text-[#09090B] border-transparent font-semibold"
                        : "bg-[#111114] text-[#A1A1AA] border-white/[0.08] hover:text-[#FAFAFA] hover:border-white/20"
                    }`}
                  >
                    {item.index} • {item.category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Timeline Card + Compact Overview Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Active Focused Detail Card */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 font-mono text-[10px] tracking-[0.14em] text-emerald-300 uppercase">
                        {currentItem.index} / {currentItem.category}
                      </span>
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        {currentItem.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif italic text-2xl sm:text-3xl text-[#FAFAFA]">
                        {currentItem.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A1A1AA]">
                        <span className="text-[#E4E4E7] font-medium">
                          {currentItem.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#71717A]">
                          <MapPin className="w-3 h-3" />
                          {currentItem.location}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-2">
                      {currentItem.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-[#A1A1AA] leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {currentItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-[#71717A]">
                      {currentItem.index} / 0{timeline.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Quick Index Rail */}
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              {timeline.map((item, idx) => {
                const isSelected = idx === activeTimelineIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTimelineIdx(idx)}
                    className={`text-left rounded-xl p-4 border transition-all ${
                      isSelected
                        ? "bg-[#16161C] border-emerald-400/35 shadow-[0_0_24px_rgba(52,211,153,0.08)]"
                        : "bg-[#111114] border-white/[0.07] hover:border-white/[0.16]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                      <span>
                        {item.index} • {item.category}
                      </span>
                      <span>{item.period}</span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#FAFAFA] line-clamp-1">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#71717A] mt-0.5 truncate">
                      {item.organization}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Resume / CV Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Resume"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#111114] border border-white/[0.12] p-6 sm:p-8 shadow-2xl space-y-6 my-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-emerald-300 uppercase">
                    Curriculum Vitae • Interactive Summary
                  </div>
                  <h3 className="font-serif italic text-3xl text-[#FAFAFA] mt-1">
                    {personal.name}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">
                    {personal.tagline} • {personal.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="h-8 w-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA]"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5 max-h-[62vh] overflow-y-auto pr-1">
                <div className="space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    Professional Summary
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {personal.aboutExtended}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    Education & Experience
                  </div>
                  {timeline.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#0B0B0E] border border-white/[0.07] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#FAFAFA]">
                          {item.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#71717A]">
                          {item.period}
                        </span>
                      </div>
                      <div className="text-xs text-cyan-300/80">{item.organization}</div>
                      <p className="text-xs text-[#A1A1AA] leading-relaxed">
                        {item.highlights[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
