"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  ExternalLink,
  FolderOpen,
  Pause,
  Play,
  Quote,
  X,
} from "lucide-react";
import {
  CredentialCategory,
  CredentialItem,
  portfolioData,
} from "@/data/portfolio";
import { SectionDivider } from "./SectionDivider";

const certAccent: Record<CredentialItem["accent"], string> = {
  emerald: "from-emerald-500/20 to-transparent border-emerald-400/25 text-emerald-300",
  cyan: "from-cyan-500/20 to-transparent border-cyan-400/25 text-cyan-300",
  violet: "from-violet-500/20 to-transparent border-violet-400/25 text-violet-300",
  amber: "from-amber-500/20 to-transparent border-amber-400/25 text-amber-300",
};

export function CredentialsSection() {
  const [activeCategory, setActiveCategory] =
    useState<CredentialCategory>("All Credentials");
  const [selectedCert, setSelectedCert] = useState<CredentialItem | null>(null);

  // Testimonial slider state
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [folderHovered, setFolderHovered] = useState(false);

  const filteredCredentials = useMemo(() => {
    if (activeCategory === "All Credentials") return portfolioData.credentials;
    return portfolioData.credentials.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % portfolioData.testimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const currentTestimonial = portfolioData.testimonials[testimonialIdx];

  const handlePrevTestimonial = () => {
    setTestimonialIdx(
      (prev) =>
        (prev - 1 + portfolioData.testimonials.length) %
        portfolioData.testimonials.length
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % portfolioData.testimonials.length);
  };

  return (
    <section id="credentials" className="relative">
      <SectionDivider index="06" label="CREDENTIALS" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12 space-y-20">
        {/* PART A: VERIFIED CERTIFICATES & BADGES */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="font-mono text-xs tracking-[0.18em] text-[#71717A] uppercase">
                06 / Verified Credentials & Trust
              </p>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#FAFAFA] leading-[1.08]">
                Verified <span className="font-serif italic">certificates</span> & badges
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Industry-aligned training spanning cybersecurity, cloud infrastructure, full-stack TypeScript, and IoT systems.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter credentials"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#111114] border border-white/[0.08] self-start lg:self-end"
            >
              {portfolioData.credentialCategories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? "text-[#09090B]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cred-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Credentials Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredCredentials.map((cert) => (
                <motion.button
                  key={cert.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setSelectedCert(cert)}
                  className="group text-left rounded-2xl surface-card surface-card-hover p-4 flex flex-col justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                >
                  {/* Miniature Certificate Document Preview */}
                  <div
                    className={`relative h-28 rounded-xl bg-gradient-to-br ${certAccent[cert.accent]} border p-3.5 flex flex-col justify-between overflow-hidden`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#D4D4D8]">
                      <span>{cert.index} • VERIFIED</span>
                      <BadgeCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-wider opacity-80">
                        {cert.issuer}
                      </div>
                      <div className="font-serif italic text-base text-[#FAFAFA] line-clamp-1 mt-0.5">
                        {portfolioData.personal.name}
                      </div>
                    </div>
                    <div className="h-px w-full bg-white/15" />
                  </div>

                  {/* Metadata */}
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] text-[#71717A] flex items-center justify-between">
                      <span>{cert.date}</span>
                      <span className="truncate max-w-[130px]">{cert.credentialId}</span>
                    </div>
                    <h3 className="text-sm font-medium text-[#FAFAFA] leading-snug group-hover:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#71717A]">{cert.category}</span>
                    <span className="text-emerald-300 group-hover:translate-x-0.5 transition-transform">
                      Inspect →
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* PART B: PEER & MENTOR TESTIMONIAL SLIDER */}
        <div className="pt-8 border-t border-white/[0.07] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#71717A] uppercase">
                Mentors, Clients & Collaborators
              </p>
              <h3 className="text-2xl sm:text-4xl font-light tracking-tight text-[#FAFAFA]">
                Trusted by{" "}
                <span className="font-serif italic">mentors, clients</span> & teammates
              </h3>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#111114] border border-white/[0.09] hover:border-white/25 font-mono text-[10px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                aria-label={autoPlay ? "Pause testimonial autoplay" : "Resume testimonial autoplay"}
              >
                {autoPlay ? <Pause className="w-3 h-3 text-emerald-400" /> : <Play className="w-3 h-3" />}
                {autoPlay ? "Auto" : "Paused"}
              </button>
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="h-9 w-9 rounded-full bg-[#111114] border border-white/[0.1] hover:border-white/25 flex items-center justify-center text-[#FAFAFA] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="h-9 w-9 rounded-full bg-[#111114] border border-white/[0.1] hover:border-white/25 flex items-center justify-center text-[#FAFAFA] transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Trust & Feedback Folder Visual */}
            <div
              onMouseEnter={() => setFolderHovered(true)}
              onMouseLeave={() => setFolderHovered(false)}
              className="lg:col-span-4 rounded-2xl surface-card p-6 flex flex-col items-center justify-between min-h-[260px] relative overflow-hidden"
            >
              <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />

              {/* Floating Endorsement Pills */}
              <div className="relative z-10 w-full flex flex-wrap justify-center gap-2 pt-2">
                {portfolioData.testimonials.map((t, idx) => {
                  const isCurrent = idx === testimonialIdx;
                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      onClick={() => setTestimonialIdx(idx)}
                      animate={{
                        y: folderHovered ? (idx % 2 === 0 ? -6 : -2) : 0,
                        rotate: folderHovered ? (idx % 2 === 0 ? -2 : 2) : 0,
                      }}
                      transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] transition-colors ${
                        isCurrent
                          ? "bg-[#FAFAFA] text-[#09090B] border-transparent font-semibold shadow-lg"
                          : "bg-[#18181E] text-[#A1A1AA] border-white/[0.1] hover:text-[#FAFAFA]"
                      }`}
                    >
                      {t.tag}
                    </motion.button>
                  );
                })}
              </div>

              {/* Stylized Folder Graphic */}
              <div className="relative z-10 mt-6 w-full max-w-[210px] rounded-xl bg-[#18181E] border border-white/[0.12] p-4 text-center shadow-xl">
                <FolderOpen className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                <div className="text-xs font-medium text-[#FAFAFA]">Trust & Feedback</div>
                <div className="font-mono text-[10px] text-[#71717A] mt-0.5">
                  0{portfolioData.testimonials.length} PERSPECTIVES
                </div>
              </div>
            </div>

            {/* Editorial Quote Card */}
            <div className="lg:col-span-8 rounded-2xl surface-card p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#71717A]">
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FAFAFA]">
                    {currentTestimonial.index} / 0{portfolioData.testimonials.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#D4D4D8]">
                    {currentTestimonial.relationship}
                  </span>
                  <span className="hidden sm:inline text-emerald-300/90">
                    {currentTestimonial.tag}
                  </span>
                </div>
                <Quote className="w-4 h-4 text-white/20" />
              </div>

              <div className="min-h-[120px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={currentTestimonial.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                    className="font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#FAFAFA] leading-relaxed"
                  >
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center font-mono text-xs font-semibold text-emerald-200">
                    {currentTestimonial.author
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#FAFAFA]">
                      {currentTestimonial.author}
                    </div>
                    <div className="text-xs text-[#71717A]">
                      {currentTestimonial.role} • {currentTestimonial.organization}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300/90">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified Endorsement
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Credential Inspection Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md p-4 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#111114] border border-white/[0.12] p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                      {selectedCert.index} • {selectedCert.issuer}
                    </div>
                    <h3 className="text-lg sm:text-xl font-medium text-[#FAFAFA]">
                      {selectedCert.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="h-8 w-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#FAFAFA]"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Stylized Certificate Display Frame */}
              <div className="rounded-xl bg-[#0B0B0E] border border-white/[0.09] p-6 text-center space-y-3 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
                <div className="relative z-10 font-mono text-[10px] tracking-[0.22em] text-emerald-300 uppercase">
                  Certificate of Completion • Verified
                </div>
                <div className="relative z-10 font-serif italic text-3xl text-[#FAFAFA]">
                  {portfolioData.personal.name}
                </div>
                <p className="relative z-10 text-xs text-[#A1A1AA] max-w-md mx-auto">
                  Awarded by <span className="text-[#FAFAFA]">{selectedCert.issuer}</span> on{" "}
                  <span className="text-[#FAFAFA]">{selectedCert.date}</span> for{" "}
                  {selectedCert.title}.
                </p>
                <div className="relative z-10 pt-2 font-mono text-[11px] text-cyan-300">
                  Credential ID: {selectedCert.credentialId}
                </div>
              </div>

              <p className="text-sm text-[#A1A1AA] leading-relaxed">{selectedCert.summary}</p>

              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-[#E4E4E7]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/[0.07]">
                <span className="font-mono text-[10px] text-[#71717A]">
                  Category: {selectedCert.category}
                </span>
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAFAFA] text-[#09090B] text-xs font-semibold hover:bg-white transition-colors"
                >
                  Verify Credential
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
