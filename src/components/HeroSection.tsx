"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { InteractivePortrait } from "./InteractivePortrait";

export function HeroSection() {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [personal.roles.length]);

  const currentRole = personal.roles[roleIndex];

  return (
    <section
      id="home"
      className="relative min-h-[96vh] flex flex-col justify-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle Ambient Architectural Grid & Radial Glow */}
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-45" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.22) 0%, rgba(34,211,238,0.12) 45%, transparent 75%)",
        }}
      />
      {/* Faint technical coordinate glyphs in corners */}
      <div className="pointer-events-none hidden lg:block absolute top-28 left-8 font-mono text-[10px] leading-5 tracking-[0.22em] text-white/[0.12] select-none">
        <div>LAT 06.7497° N</div>
        <div>LNG 125.3572° E</div>
        <div>NODE // DSSC-PH</div>
      </div>
      <div className="pointer-events-none hidden lg:block absolute bottom-20 right-8 font-mono text-[10px] leading-5 tracking-[0.22em] text-white/[0.12] text-right select-none">
        <div>SYS.BUILD 2026.Q4</div>
        <div>RENDER // OBSIDIAN</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-7"
        >
          {/* Greeting / Collection Tag */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-white/[0.08]">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
              {personal.collectionLabel}
            </span>
          </div>

          {/* Display Headline */}
          <div className="space-y-3">
            <h1 className="font-serif italic text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.98] tracking-tight text-[#FAFAFA]">
              {personal.name}
            </h1>

            {/* Animated Cycling Role Subtitle */}
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xl sm:text-2xl text-[#A1A1AA] pt-1">
              <span className="font-light">A</span>
              <span className="relative inline-flex min-w-[215px] sm:min-w-[260px] h-[1.45em] overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ y: 26, opacity: 0, filter: "blur(5px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -26, opacity: 0, filter: "blur(5px)" }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="font-serif italic text-[#FAFAFA] text-2xl sm:text-3xl leading-tight whitespace-nowrap"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-base sm:text-lg text-[#71717A] font-normal">
                based in {personal.location}.
              </span>
            </div>
          </div>

          {/* Brief Value Statement */}
          <p className="max-w-xl text-[15px] sm:text-base leading-relaxed text-[#A1A1AA]">
            {personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAFAFA] text-[#09090B] text-sm font-semibold hover:bg-white transition-all shadow-[0_0_25px_rgba(255,255,255,0.14)]"
            >
              <span>View Selected Work</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111114] border border-white/[0.12] hover:border-white/25 text-[#FAFAFA] text-sm font-medium transition-all"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Get in Touch</span>
            </a>

            <a
              href="#stack"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
            >
              <span>Explore Stack</span>
              <span className="font-mono text-xs">→</span>
            </a>
          </div>

          {/* Quick Social Links Row */}
          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.06] max-w-lg">
            {personal.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#71717A] hover:text-[#FAFAFA] transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
            <span className="font-mono text-[11px] text-emerald-400/75 ml-auto hidden sm:inline">
              {personal.tagline}
            </span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: INTERACTIVE PORTRAIT WITH CURSOR GRAPHITE SKETCH REVEAL */}
        <InteractivePortrait />
      </div>

      {/* Bottom Scroll Cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mt-14 mx-auto inline-flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#71717A] hover:text-[#FAFAFA] transition-colors uppercase"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}
