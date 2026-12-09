"use client";

import React from "react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

const accentStyles: Record<ProjectItem["theme"], { glow: string; badge: string; bar: string }> = {
  emerald: {
    glow: "from-emerald-500/25 via-emerald-400/5 to-transparent",
    badge: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
    bar: "bg-emerald-400",
  },
  cyan: {
    glow: "from-cyan-500/25 via-cyan-400/5 to-transparent",
    badge: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
    bar: "bg-cyan-400",
  },
  amber: {
    glow: "from-amber-500/25 via-amber-400/5 to-transparent",
    badge: "text-amber-300 border-amber-400/30 bg-amber-500/10",
    bar: "bg-amber-400",
  },
  violet: {
    glow: "from-violet-500/25 via-violet-400/5 to-transparent",
    badge: "text-violet-300 border-violet-400/30 bg-violet-500/10",
    bar: "bg-violet-400",
  },
  rose: {
    glow: "from-rose-500/25 via-rose-400/5 to-transparent",
    badge: "text-rose-300 border-rose-400/30 bg-rose-500/10",
    bar: "bg-rose-400",
  },
  slate: {
    glow: "from-zinc-400/20 via-zinc-500/5 to-transparent",
    badge: "text-zinc-200 border-white/20 bg-white/10",
    bar: "bg-zinc-200",
  },
};

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const style = accentStyles[project.theme];

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0B0B0E] ${
        compact ? "h-56 sm:h-64" : "h-full min-h-[270px] sm:min-h-[340px]"
      }`}
    >
      {/* Ambient Radial Spotlight */}
      <div className={`absolute inset-0 bg-gradient-to-br ${style.glow}`} />
      <div className="absolute inset-0 grid-overlay opacity-50" />

      {/* Top Window Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-white/[0.06] bg-black/40 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full bg-white/20" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-white/15" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-white/10" />
          <span className="ml-1.5 sm:ml-2 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] text-[#A1A1AA] truncate">
            {project.index} • {project.category} • {project.year}
          </span>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 rounded-full border font-mono text-[8px] sm:text-[9px] tracking-wider uppercase ${style.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${style.bar}`} />
          {project.status}
        </span>
      </div>

      {/* Bespoke Project UI Mockup Body */}
      <div className="relative z-10 h-[calc(100%-36px)] p-3 sm:p-5 flex items-center justify-center">
        {project.visualType === "hydro-monitor" && (
          <div className="w-full max-w-md rounded-xl bg-[#101218] border border-cyan-400/20 p-3 sm:p-4 space-y-2.5 sm:space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[8px] sm:text-[9px] text-cyan-300 tracking-widest uppercase truncate">
                  HYDROMONITOR // MICRO-HYDRO TURBINE
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#FAFAFA] mt-0.5 truncate">
                  Live Generation &amp; Hydraulic Telemetry
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/30 font-mono text-[8px] sm:text-[9px] text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
                ONLINE
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-1.5 sm:p-2 min-w-0">
                <div className="font-mono text-[8px] sm:text-[9px] text-[#71717A] truncate">OUTPUT</div>
                <div className="font-mono text-xs sm:text-sm text-cyan-300 font-semibold truncate">148.6 W</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-1.5 sm:p-2 min-w-0">
                <div className="font-mono text-[8px] sm:text-[9px] text-[#71717A] truncate">TURBINE</div>
                <div className="font-mono text-xs sm:text-sm text-emerald-300 font-semibold truncate">1,240 RPM</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-1.5 sm:p-2 min-w-0">
                <div className="font-mono text-[8px] sm:text-[9px] text-[#71717A] truncate">FLOW RATE</div>
                <div className="font-mono text-xs sm:text-sm text-[#FAFAFA] font-semibold truncate">18.4 L/m</div>
              </div>
            </div>
            {/* Hydro Power Curve Bars */}
            <div className="space-y-1">
              <div className="flex items-end gap-1 h-8 sm:h-9">
                {[42, 48, 56, 60, 68, 72, 76, 82, 79, 85, 88, 84, 90, 86, 92, 89].map(
                  (h, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/20 via-cyan-400/60 to-emerald-300/90"
                      style={{ height: `${h}%` }}
                    />
                  )
                )}
              </div>
              <div className="flex items-center justify-between font-mono text-[8px] sm:text-[9px] text-[#71717A]">
                <span>VOLTAGE 12.8V DC</span>
                <span className="text-cyan-300/90">EFFICIENCY 91.4%</span>
              </div>
            </div>
          </div>
        )}

        {project.visualType === "figma-transfer" && (
          <div className="w-full max-w-md rounded-xl bg-[#12111A] border border-violet-400/25 p-3 sm:p-4 space-y-2.5 sm:space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[8px] sm:text-[9px] text-violet-300 tracking-widest uppercase truncate">
                  FIGMA MAKE // WIRELESS FILE SYNC
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#FAFAFA] mt-0.5 truncate">
                  Cross-Platform Peer Transfer
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-400/30 font-mono text-[8px] sm:text-[9px] text-violet-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                PAIRED
              </span>
            </div>

            {/* Active Transfer Bar */}
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-2.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[9px]">
                <span className="text-[#FAFAFA] truncate">Design_Assets_v2.zip</span>
                <span className="text-violet-300 shrink-0">84% • 42 MB/s</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300" />
              </div>
            </div>

            {/* Synced Queue & Devices */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5 flex items-center justify-between gap-1.5 min-w-0">
                <span className="text-[10px] text-[#D4D4D8] truncate">Laptop ↔ Phone</span>
                <span className="font-mono text-[8px] text-emerald-300 shrink-0">SYNCED</span>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5 flex items-center justify-between gap-1.5 min-w-0">
                <span className="text-[10px] text-[#D4D4D8] truncate">Web • Mobile</span>
                <span className="font-mono text-[8px] text-cyan-300 shrink-0">INSTANT</span>
              </div>
            </div>
          </div>
        )}

        {project.visualType === "cafe-loyalty" && (
          <div className="w-full max-w-md grid grid-cols-12 gap-3 items-center">
            {/* Phone Loyalty Card */}
            <div className="col-span-7 rounded-xl bg-[#131318] border border-white/10 p-3.5 shadow-2xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-amber-300 tracking-widest uppercase">
                  KAPE SUR • MEMBER PASS
                </span>
                <span className="font-mono text-[9px] text-[#71717A]">7 / 8 STAMPS</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-7 rounded-lg flex items-center justify-center border text-[10px] font-mono ${
                      i < 7
                        ? "bg-amber-400/15 border-amber-400/40 text-amber-200"
                        : "bg-white/[0.03] border-dashed border-white/15 text-[#71717A]"
                    }`}
                  >
                    {i < 7 ? "★" : "+"}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-white/[0.06] text-[10px]">
                <span className="text-[#A1A1AA]">Next Free Craft Latte</span>
                <span className="font-mono text-emerald-300">QR READY</span>
              </div>
            </div>
            {/* Barista Queue Card */}
            <div className="col-span-5 rounded-xl bg-[#111115] border border-white/10 p-3 space-y-2">
              <div className="font-mono text-[9px] text-[#71717A] uppercase">Live Queue</div>
              {["#104 Oat Cortado", "#105 Spanish Latte", "#106 Cold Brew"].map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1.5 border border-white/[0.05]"
                >
                  <span className="text-[10px] text-[#FAFAFA] truncate">{item}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      idx === 0 ? "bg-emerald-400" : "bg-amber-400/70"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualType === "solar-sms" && (
          <div className="w-full max-w-md rounded-xl bg-[#111116] border border-white/10 p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-[9px] text-emerald-300 tracking-widest uppercase">
                  ESP32-GATEWAY // NODE DIGOS-02
                </div>
                <div className="text-xs font-medium text-[#FAFAFA] mt-0.5">
                  River Level & Solar Autonomy Telemetry
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 font-mono text-[9px] text-emerald-300">
                GSM ARMED
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="font-mono text-[9px] text-[#71717A]">BATTERY</div>
                <div className="font-mono text-sm text-emerald-300 font-semibold">13.4V</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="font-mono text-[9px] text-[#71717A]">RIVER STAGE</div>
                <div className="font-mono text-sm text-amber-300 font-semibold">2.18m</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2">
                <div className="font-mono text-[9px] text-[#71717A]">SMS QUEUE</div>
                <div className="font-mono text-sm text-cyan-300 font-semibold">142 OK</div>
              </div>
            </div>
            {/* Waveform / Bar Telemetry */}
            <div className="flex items-end gap-1.5 h-10 pt-1">
              {[38, 44, 42, 55, 62, 74, 80, 71, 66, 78, 86, 68, 60, 52].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/25 to-emerald-400/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {project.visualType === "campus-portal" && (
          <div className="w-full max-w-md rounded-xl bg-[#111116] border border-white/10 p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <span className="font-mono text-[10px] text-cyan-300">DSSC SYNCTRACK // CLEARANCE</span>
              <span className="font-mono text-[9px] text-[#71717A]">AY 2025–2026</span>
            </div>
            <div className="space-y-2">
              {[
                { dept: "Capstone Adviser Sign-Off", state: "VERIFIED" },
                { dept: "Computing Lab 3 Equipment Return", state: "CLEARED" },
                { dept: "Department Chair Final Approval", state: "SIGNED" },
              ].map((row) => (
                <div
                  key={row.dept}
                  className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 border border-white/[0.06]"
                >
                  <span className="text-[11px] text-[#E4E4E7]">{row.dept}</span>
                  <span className="font-mono text-[9px] text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 px-2 py-0.5 rounded-full">
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualType === "agro-vision" && (
          <div className="w-full max-w-md grid grid-cols-12 gap-3 items-center">
            <div className="col-span-6 relative rounded-xl bg-[#121218] border border-violet-400/25 p-3 h-36 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[9px] text-violet-300">
                <span>SCANNER.ONNX</span>
                <span>210ms</span>
              </div>
              <div className="relative mx-auto w-20 h-14 rounded-lg border border-dashed border-emerald-400/60 flex items-center justify-center bg-emerald-500/5">
                <span className="font-mono text-[9px] text-emerald-300">ROI 94.8%</span>
              </div>
              <div className="font-mono text-[9px] text-[#A1A1AA]">CLASS: BLACK SIGATOKA</div>
            </div>
            <div className="col-span-6 rounded-xl bg-[#111115] border border-white/10 p-3 space-y-2">
              <div className="font-mono text-[9px] text-[#71717A] uppercase">Advisory Output</div>
              <div className="text-xs font-medium text-[#FAFAFA]">Bilingual Triage Ready</div>
              <div className="space-y-1.5">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[93%] bg-violet-400" />
                </div>
                <div className="flex justify-between font-mono text-[9px] text-[#A1A1AA]">
                  <span>Confidence</span>
                  <span className="text-violet-300">93.2%</span>
                </div>
              </div>
              <div className="text-[10px] text-[#A1A1AA] leading-snug">
                EN + Cebuano field treatment steps cached offline.
              </div>
            </div>
          </div>
        )}

        {project.visualType === "net-guard" && (
          <div className="w-full max-w-md rounded-xl bg-[#101015] border border-white/10 p-4 font-mono text-[10px] space-y-2.5 shadow-2xl">
            <div className="flex items-center justify-between text-rose-300">
              <span>NETGUARD // SSH & TLS WATCHDOG</span>
              <span className="text-emerald-300">14/14 NODES UP</span>
            </div>
            <div className="space-y-1.5 text-[#A1A1AA]">
              <div className="flex justify-between bg-white/[0.03] px-2.5 py-1.5 rounded">
                <span>ubuntu-lab-01.dssc</span>
                <span className="text-emerald-300">CPU 18% • TLS 64d</span>
              </div>
              <div className="flex justify-between bg-rose-500/10 border border-rose-400/25 px-2.5 py-1.5 rounded text-rose-200">
                <span>ssh-auth anomaly blocked</span>
                <span>UFW DROP</span>
              </div>
              <div className="flex justify-between bg-white/[0.03] px-2.5 py-1.5 rounded">
                <span>pg-backup-cron.service</span>
                <span className="text-cyan-300">SYNCED 02:00</span>
              </div>
            </div>
          </div>
        )}

        {project.visualType === "pulse-pos" && (
          <div className="w-full max-w-md grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#131318] border border-white/10 p-3.5 space-y-2">
              <div className="font-mono text-[9px] text-[#A1A1AA] uppercase">11:45 Pickup Slot</div>
              <div className="text-xs font-semibold text-[#FAFAFA]">Chicken Katsu Bowl</div>
              <div className="flex items-center justify-between text-[10px] text-[#A1A1AA]">
                <span>Stall 02 • Ready in 4m</span>
                <span className="font-mono text-emerald-300">PAID</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/4 bg-emerald-400" />
              </div>
            </div>
            <div className="rounded-xl bg-[#111115] border border-white/10 p-3.5 flex flex-col justify-between">
              <div className="font-mono text-[9px] text-[#71717A] uppercase">Queue Speed</div>
              <div className="font-serif italic text-3xl text-[#FAFAFA]">-54%</div>
              <div className="font-mono text-[9px] text-[#A1A1AA]">AVG BREAK WAIT TIME</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
