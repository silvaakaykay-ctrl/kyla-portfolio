"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { MilestoneItem, portfolioData } from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";

const accentGradients: Record<MilestoneItem["accent"], { bg: string; chip: string; line: string }> = {
  emerald: {
    bg: "from-emerald-500/20 via-emerald-950/30 to-[#0B0B0E]",
    chip: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
    line: "bg-emerald-400",
  },
  cyan: {
    bg: "from-cyan-500/20 via-cyan-950/30 to-[#0B0B0E]",
    chip: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
    line: "bg-cyan-400",
  },
  violet: {
    bg: "from-violet-500/20 via-violet-950/30 to-[#0B0B0E]",
    chip: "text-violet-300 border-violet-400/30 bg-violet-500/10",
    line: "bg-violet-400",
  },
  amber: {
    bg: "from-amber-500/20 via-amber-950/30 to-[#0B0B0E]",
    chip: "text-amber-300 border-amber-400/30 bg-amber-500/10",
    line: "bg-amber-400",
  },
  rose: {
    bg: "from-rose-500/20 via-rose-950/30 to-[#0B0B0E]",
    chip: "text-rose-300 border-rose-400/30 bg-rose-500/10",
    line: "bg-rose-400",
  },
};

function MilestoneArtwork({ item }: { item: MilestoneItem }) {
  const style = accentGradients[item.accent];

  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <div
      className={`relative h-full w-full bg-gradient-to-br ${style.bg} overflow-hidden transition-transform duration-700 group-hover:scale-105`}
    >
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <div className="absolute inset-0 scanlines opacity-40" />

      {/* Decorative Geometric Stage Frame */}
      <div className="absolute inset-5 rounded-xl border border-white/[0.08] flex flex-col justify-between p-4 bg-black/25 backdrop-blur-[2px]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
          <span>FRAME // {item.index}</span>
          <span className={`px-2 py-0.5 rounded-full border text-[9px] ${style.chip}`}>
            {item.date}
          </span>
        </div>

        <div className="my-auto py-3 space-y-2">
          <div className="flex items-center gap-2">
            <span className={`h-1.5 w-8 rounded-full ${style.line}`} />
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#A1A1AA] uppercase">
              {item.role}
            </span>
          </div>
          <div className="font-serif italic text-2xl sm:text-3xl text-[#FAFAFA] leading-tight">
            {item.title}
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 shrink-0" />
            {item.location}
          </span>
          <span className="inline-flex items-center gap-1 text-[#A1A1AA]">
            <Sparkles className="w-3 h-3" />
            VIEW
          </span>
        </div>
      </div>
    </div>
  );
}

export function MilestonesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<MilestoneItem | null>(null);

  const scrollByAmount = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = dir === "left" ? -380 : 380;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="milestones" className="relative">
      <SectionDivider index="05" label="MILESTONES" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
        {/* Header & Horizontal Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
              05 / Events & Milestones Gallery
            </p>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#FAFAFA] leading-[1.08]">
              Hackathons, workshops &{" "}
              <span className="font-serif italic">milestones</span>
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Snapshots from civic tech sprints, DSSC campus showcases, and community workshops across Davao Region. Click any frame to read the story.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll milestones left"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111114] border border-white/[0.1] hover:border-white/25 text-[#FAFAFA] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll milestones right"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111114] border border-white/[0.1] hover:border-white/25 text-[#FAFAFA] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
        >
          {portfolioData.milestones.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setSelected(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(item);
                }
              }}
              className="group snap-start shrink-0 w-[85vw] sm:w-[370px] rounded-2xl surface-card surface-card-hover overflow-hidden cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            >
              {/* Zoomable Visual Frame */}
              <div className="relative h-56 overflow-hidden border-b border-white/[0.07]">
                <MilestoneArtwork item={item} />
                <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-[#FAFAFA]">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Caption Details */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                    <span className="text-emerald-300/90">{item.event}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-base font-medium text-[#FAFAFA] group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] font-mono text-[10px] text-[#A1A1AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Milestone Story Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#111114] border border-white/[0.12] overflow-hidden shadow-2xl"
            >
              <div className="relative h-64 sm:h-72 border-b border-white/[0.08]">
                <MilestoneArtwork item={selected} />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close milestone modal"
                  className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-[#FAFAFA] hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {selected.date}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {selected.location}
                  </span>
                  <span>•</span>
                  <span>{selected.role}</span>
                </div>

                <div>
                  <h3 className="font-serif italic text-3xl text-[#FAFAFA]">
                    {selected.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300/90 mt-1">
                    {selected.event}
                  </p>
                </div>

                <p className="text-sm text-[#A1A1AA] leading-relaxed">{selected.story}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#E4E4E7]"
                    >
                      {tag}
                    </span>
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
