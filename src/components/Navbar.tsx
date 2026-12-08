"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = portfolioData.navLinks.map((l) => l.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.3, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const primaryLinks = portfolioData.navLinks.filter((l) =>
    ["About", "Work", "Stack", "Expertise", "Contact"].includes(l.label)
  );

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-5xl mx-auto flex justify-center">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 px-2.5 sm:px-3.5 py-2 rounded-full glass-pill transition-all duration-300 ${
            scrolled
              ? "shadow-[0_12px_40px_rgba(0,0,0,0.65)] border-white/[0.12]"
              : "shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
          } w-full md:w-auto`}
        >
          {/* Monogram Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 pl-1 pr-2 py-0.5 rounded-full focus:outline-none"
            aria-label={`${portfolioData.personal.name} home`}
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#18181D] border border-white/15 group-hover:border-emerald-400/50 transition-colors">
              <span className="font-mono text-xs font-semibold tracking-tight text-[#FAFAFA]">
                {portfolioData.personal.monogram}
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#111114]" />
            </span>
            <span className="md:hidden font-mono text-xs tracking-wider text-[#FAFAFA]">
              {portfolioData.personal.name}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {primaryLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    isActive ? "text-[#FAFAFA]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Status Pill + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/[0.08] border border-emerald-400/25 hover:border-emerald-400/50 hover:bg-emerald-500/[0.14] transition-all"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] tracking-wide text-emerald-200 whitespace-nowrap">
                {portfolioData.personal.availability}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] border border-white/10 text-[#FAFAFA]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2.5 max-w-md mx-auto rounded-2xl glass-pill p-3 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {primaryLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                      isActive
                        ? "bg-white/[0.08] text-[#FAFAFA]"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] text-[#71717A]">↗</span>
                  </a>
                );
              })}
              <div className="mt-2 pt-2 border-t border-white/[0.08] flex items-center justify-between px-3 py-1.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {portfolioData.personal.availability}
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">
                  {portfolioData.personal.timezone}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
