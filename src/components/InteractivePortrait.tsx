"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

/**
 * Generates a pixel-aligned graphite pencil sketch data URL from a portrait image
 * using the classic Color-Dodge (grayscale + inverted blurred grayscale) + subtle
 * hatching algorithm, preserving the original PNG alpha cutout.
 */
function buildGraphiteSketchDataUrl(img: HTMLImageElement): string {
  const maxDim = 900;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  // 1. Original pixel data
  const baseCanvas = document.createElement("canvas");
  baseCanvas.width = width;
  baseCanvas.height = height;
  const baseCtx = baseCanvas.getContext("2d", { willReadFrequently: true });
  if (!baseCtx) return img.src;
  baseCtx.drawImage(img, 0, 0, width, height);
  const srcData = baseCtx.getImageData(0, 0, width, height);

  // 2. Inverted grayscale canvas
  const invCanvas = document.createElement("canvas");
  invCanvas.width = width;
  invCanvas.height = height;
  const invCtx = invCanvas.getContext("2d", { willReadFrequently: true });
  if (!invCtx) return img.src;
  const invImg = invCtx.createImageData(width, height);

  const grayValues = new Uint8ClampedArray(width * height);
  const alphaValues = new Uint8ClampedArray(width * height);

  for (let i = 0, p = 0; i < srcData.data.length; i += 4, p++) {
    const r = srcData.data[i];
    const g = srcData.data[i + 1];
    const b = srcData.data[i + 2];
    const a = srcData.data[i + 3];
    // Slight contrast lift before sketch dodge
    const lum = Math.min(255, Math.max(0, Math.round(0.299 * r + 0.587 * g + 0.114 * b)));
    grayValues[p] = lum;
    alphaValues[p] = a;

    // For transparent background pixels, fill inverted buffer with neutral white (255)
    // so blur doesn't bleed dark halo artifacts around the hair cutout
    const inv = a > 12 ? 255 - lum : 0;
    invImg.data[i] = inv;
    invImg.data[i + 1] = inv;
    invImg.data[i + 2] = inv;
    invImg.data[i + 3] = 255;
  }
  invCtx.putImageData(invImg, 0, 0);

  // 3. Gaussian blur the inverted grayscale buffer
  const blurCanvas = document.createElement("canvas");
  blurCanvas.width = width;
  blurCanvas.height = height;
  const blurCtx = blurCanvas.getContext("2d", { willReadFrequently: true });
  if (!blurCtx) return img.src;
  blurCtx.filter = "blur(9px)";
  blurCtx.drawImage(invCanvas, 0, 0);
  const blurData = blurCtx.getImageData(0, 0, width, height).data;

  // 4. Color-Dodge blend + subtle graphite shading & directional pencil grain
  const outImg = baseCtx.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      const i = p * 4;
      const a = alphaValues[p];

      if (a < 8) {
        outImg.data[i + 3] = 0;
        continue;
      }

      const gray = grayValues[p];
      const blurInv = blurData[i];

      // Color dodge formula
      const dodged =
        blurInv >= 254 ? 255 : Math.min(255, Math.round((gray * 255) / (255 - blurInv)));

      // Blend 76% color-dodge pencil lines with 24% tonal grayscale so dark vest/hair keeps rich charcoal depth
      let tone = dodged * 0.74 + gray * 0.26;

      // Subtle diagonal pencil cross-hatch in mid-to-shadow tones
      if (tone < 185) {
        const hatchA = (x + y) % 5 === 0 ? -10 : 0;
        const hatchB = tone < 110 && (x - y + 1000) % 7 === 0 ? -9 : 0;
        tone += hatchA + hatchB;
      }

      // Fine organic graphite paper grain
      const noise = (((x * 374761393 + y * 668265263) ^ (x * y)) & 15) - 7;
      tone = Math.min(248, Math.max(16, Math.round(tone + noise * 0.65)));

      // Crisp graphite S-curve contrast
      const norm = tone / 255;
      const curved = Math.round(
        Math.min(250, Math.max(14, (norm < 0.5 ? 2 * norm * norm : 1 - Math.pow(-2 * norm + 2, 2) / 2) * 246 + 6))
      );

      outImg.data[i] = curved;
      outImg.data[i + 1] = curved;
      outImg.data[i + 2] = Math.min(255, curved + 2); // cool silver-graphite tint
      outImg.data[i + 3] = a;
    }
  }

  baseCtx.clearRect(0, 0, width, height);
  baseCtx.putImageData(outImg, 0, 0);
  return baseCanvas.toDataURL("image/png");
}

export function InteractivePortrait() {
  const { personal } = portfolioData;
  const containerRef = useRef<HTMLDivElement>(null);

  const [sketchUrl, setSketchUrl] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 45 });
  const [pixelCursor, setPixelCursor] = useState({ x: 195, y: 210 });

  // Generate pixel-aligned graphite sketch texture once from the actual portrait
  useEffect(() => {
    if (!personal.portraitImage) return;
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      try {
        const dataUrl = buildGraphiteSketchDataUrl(img);
        setSketchUrl(dataUrl);
      } catch {
        setSketchUrl(null);
      }
    };
    img.src = personal.portraitImage;
    return () => {
      active = false;
    };
  }, [personal.portraitImage]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setPixelCursor({ x: px, y: py });
    setCursor({
      x: (px / rect.width) * 100,
      y: (py / rect.height) * 100,
    });
  };

  const handleToggleLock = () => {
    setIsLocked((prev) => !prev);
  };

  // Spotlight reveal mask: 100% when locked, crisp radial circle around cursor on hover, 0px when idle
  const revealRadius = isLocked ? 140 : isHovered ? 34 : 0;
  const maskGradient = isLocked
    ? "radial-gradient(circle at 50% 50%, black 100%, black 100%)"
    : `radial-gradient(circle ${revealRadius * 3.8}px at ${pixelCursor.x}px ${pixelCursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.98) 68%, rgba(0,0,0,0) 100%)`;

  const statusLeft = isLocked
    ? "GRAPHITE LOCKED"
    : isHovered
      ? "SKETCH REVEAL ACTIVE"
      : "HOVER FOR GRAPHITE";

  const statusRight = isLocked ? "Click to reset" : "Click to lock";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="lg:col-span-5 flex justify-center lg:justify-end"
    >
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handlePointerMove}
        onClick={handleToggleLock}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleLock();
          }
        }}
        aria-label="Interactive portrait — hover for graphite sketch reveal, click to lock"
        aria-pressed={isLocked}
        className="group relative w-full max-w-[360px] sm:max-w-[395px] aspect-[4/5] rounded-2xl bg-[#111114] border border-white/[0.1] overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.78)] cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
      >
        {/* Corner Crosshairs */}
        <span className="pointer-events-none absolute top-3 left-3 z-40 h-3.5 w-3.5 border-t border-l border-white/40 transition-colors group-hover:border-white/70" />
        <span className="pointer-events-none absolute top-3 right-3 z-40 h-3.5 w-3.5 border-t border-r border-white/40 transition-colors group-hover:border-white/70" />
        <span className="pointer-events-none absolute bottom-3 left-3 z-40 h-3.5 w-3.5 border-b border-l border-white/40 transition-colors group-hover:border-white/70" />
        <span className="pointer-events-none absolute bottom-3 right-3 z-40 h-3.5 w-3.5 border-b border-r border-white/40 transition-colors group-hover:border-white/70" />

        {/* ================================================================
            BASE LAYER: FULL-COLOR STUDIO CUTOUT PORTRAIT (matches video 00:03)
           ================================================================ */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 52% 32%, #2B2B32 0%, #17171C 48%, #0C0C0F 100%)",
          }}
        >
          {/* Subtle dotted/architectural matrix behind subject */}
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-45" />
          {/* Soft studio backlight behind shoulders/head */}
          <div
            className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-60 h-60 rounded-full blur-3xl opacity-30"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(161,161,170,0.08) 55%, transparent 75%)",
            }}
          />

          {personal.portraitImage && (
            <div className="absolute inset-0 flex items-end justify-center pt-10 overflow-hidden">
              <img
                src={personal.portraitImage}
                alt={personal.name}
                draggable={false}
                className="w-[106%] h-[96%] max-w-none object-cover object-[50%_6%] drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out"
                style={{
                  transform: isHovered
                    ? `scale(1.03) translate(${(50 - cursor.x) * 0.04}%, ${(50 - cursor.y) * 0.03}%)`
                    : "scale(1.015)",
                }}
              />
            </div>
          )}

          {/* Subtle dark bottom editorial vignette for crisp label readability */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#09090B]/70 to-transparent" />
        </div>

        {/* ================================================================
            REVEAL LAYER: PIXEL-ALIGNED GRAPHITE PENCIL SKETCH (matches video 00:05–00:06)
           ================================================================ */}
        {personal.portraitImage && (
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-[opacity] duration-300"
            style={{
              opacity: isLocked || isHovered ? 1 : 0,
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
              background:
                "radial-gradient(circle at 50% 34%, #EDEDEF 0%, #D4D4D8 52%, #A1A1AA 100%)",
            }}
          >
            {/* Subtle graphite paper dot grid */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(9,9,11,0.22) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />

            <div className="absolute inset-0 flex items-end justify-center pt-10 overflow-hidden">
              <img
                src={sketchUrl ?? personal.portraitImage}
                alt=""
                aria-hidden="true"
                draggable={false}
                className={`w-[106%] h-[96%] max-w-none object-cover object-[50%_6%] transition-transform duration-500 ease-out ${
                  sketchUrl
                    ? "contrast-[1.08] brightness-[1.02]"
                    : "grayscale contrast-[2.1] brightness-[1.15]"
                }`}
                style={{
                  transform: isHovered
                    ? `scale(1.03) translate(${(50 - cursor.x) * 0.04}%, ${(50 - cursor.y) * 0.03}%)`
                    : "scale(1.015)",
                }}
              />
            </div>

            {/* Matching bottom vignette for readable metadata when locked in graphite mode */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/40 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#09090B]/65 to-transparent" />
          </div>
        )}

        {/* Cursor-Following Delicate Spotlight Ring (hover only, not locked) */}
        {isHovered && !isLocked && (
          <div
            className="pointer-events-none absolute z-30 rounded-full border border-white/30 shadow-[0_0_24px_rgba(255,255,255,0.18)]"
            style={{
              width: 245,
              height: 245,
              left: pixelCursor.x - 122.5,
              top: pixelCursor.y - 122.5,
            }}
          />
        )}

        {/* Fine Scanline Texture */}
        <div className="pointer-events-none absolute inset-0 scanlines opacity-40 z-30" />

        {/* Top Floating Metadata Bar (matches video: handle left, 00 • PORTRAIT right) */}
        <div className="pointer-events-none absolute top-5 inset-x-6 z-40 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
          <span className="text-[#D4D4D8]/90 drop-shadow-sm">{personal.handle}</span>
          <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]/90 drop-shadow-sm">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isLocked ? "bg-cyan-400" : "bg-emerald-400"
              }`}
            />
            00 • PORTRAIT
          </span>
        </div>

        {/* Bottom Floating Metadata Bar (matches video: HOVER FOR GRAPHITE / Click to lock) */}
        <div className="pointer-events-none absolute bottom-5 inset-x-6 z-40 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
          <span
            className={
              isLocked
                ? "text-cyan-300"
                : isHovered
                  ? "text-emerald-300"
                  : "text-[#D4D4D8]/90"
            }
          >
            {statusLeft}
          </span>
          <span className="text-[#A1A1AA]">{statusRight}</span>
        </div>
      </div>
    </motion.div>
  );
}
