"use client";

import React, { useCallback, useState } from "react";
import { Preloader } from "./Preloader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { WorkSection } from "./WorkSection";
import { TechStackSection } from "./TechStackSection";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { AboutSection } from "./AboutSection";
import { ContactFooter } from "./ContactFooter";

export function PortfolioApp() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [externalProjectId, setExternalProjectId] = useState<string | null>(null);

  const handleOpenProject = useCallback((projectId: string) => {
    setExternalProjectId(projectId);
    const el = document.getElementById("work");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleClearExternalProject = useCallback(() => {
    setExternalProjectId(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <WorkSection
          externalSelectedProjectId={externalProjectId}
          onClearExternalProject={handleClearExternalProject}
        />
        <TechStackSection onOpenProject={handleOpenProject} />
        <CapabilitiesSection onOpenProject={handleOpenProject} />
      </main>

      <ContactFooter />
    </div>
  );
}
