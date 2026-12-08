"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { portfolioData } from "@/data/portfolio";

function drawCardFaceCanvas(
  canvas: HTMLCanvasElement,
  side: "front" | "back",
  portraitImg?: HTMLImageElement | null
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { personal } = portfolioData;

  // Base Obsidian Matte Surface
  const bgGrad = ctx.createLinearGradient(0, 0, 768, 1152);
  bgGrad.addColorStop(0, "#17171D");
  bgGrad.addColorStop(0.5, "#101014");
  bgGrad.addColorStop(1, "#09090C");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 768, 1152);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 768; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1152);
    ctx.stroke();
  }
  for (let y = 0; y <= 1152; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(768, y);
    ctx.stroke();
  }

  // Hairline inner frame
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 704, 1088);

  // Punch hole visual at top center
  ctx.fillStyle = "#060608";
  ctx.beginPath();
  ctx.roundRect(318, 56, 132, 26, 13);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.stroke();

  if (side === "front") {
    // Subtle emerald glow top right
    const glow = ctx.createRadialGradient(620, 180, 20, 620, 180, 290);
    glow.addColorStop(0, "rgba(52, 211, 153, 0.22)");
    glow.addColorStop(1, "rgba(52, 211, 153, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 768, 520);

    // Top Header
    ctx.fillStyle = "#A1A1AA";
    ctx.font = "600 20px monospace";
    ctx.fillText("DEV PASS // 2026", 62, 136);

    ctx.fillStyle = "#34D399";
    ctx.beginPath();
    ctx.arc(640, 128, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "600 18px monospace";
    ctx.fillText("ACTIVE", 658, 135);

    // Portrait Frame
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(62, 178, 644, 410, 24);
    ctx.fillStyle = "#16161C";
    ctx.fill();
    ctx.clip();

    const halo = ctx.createRadialGradient(384, 345, 25, 384, 345, 240);
    halo.addColorStop(0, "rgba(255, 255, 255, 0.16)");
    halo.addColorStop(1, "rgba(9, 9, 11, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(62, 178, 644, 410);

    if (portraitImg && portraitImg.naturalWidth > 0) {
      // Draw crisp editorial monochrome portrait inside ID card frame (matching reference video 00:40)
      ctx.filter = "grayscale(100%) contrast(116%) brightness(102%)";
      const frameW = 644;
      const frameH = 410;
      const imgAspect = portraitImg.naturalWidth / portraitImg.naturalHeight;
      const drawW = frameW * 0.84;
      const drawH = drawW / imgAspect;
      const drawX = 62 + (frameW - drawW) / 2;
      const drawY = 186;
      ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
      ctx.filter = "none";

      const bottomFade = ctx.createLinearGradient(0, 480, 0, 588);
      bottomFade.addColorStop(0, "rgba(16,16,20,0)");
      bottomFade.addColorStop(1, "rgba(16,16,20,0.88)");
      ctx.fillStyle = bottomFade;
      ctx.fillRect(62, 480, 644, 110);
    } else {
      // Monogram Fallback Ring
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(384, 355, 118, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#FAFAFA";
      ctx.font = "italic 112px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(personal.monogram, 384, 392);
      ctx.textAlign = "left";
    }

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "500 17px monospace";
    ctx.textAlign = "right";
    ctx.fillText(personal.handle.toUpperCase(), 682, 566);
    ctx.textAlign = "left";
    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(62, 178, 644, 410, 24);
    ctx.stroke();

    // Name & Role
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "italic 62px Georgia, serif";
    ctx.fillText(personal.name, 62, 678);

    ctx.fillStyle = "#34D399";
    ctx.font = "600 22px monospace";
    ctx.fillText("FULL-STACK DEVELOPER • BSIT", 62, 722);

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "400 24px system-ui, sans-serif";
    ctx.fillText("Davao del Sur State College", 62, 766);

    // Divider
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(62, 814);
    ctx.lineTo(706, 814);
    ctx.stroke();

    // Metadata + Deterministic QR Grid
    ctx.fillStyle = "#71717A";
    ctx.font = "500 17px monospace";
    ctx.fillText("ID NUMBER", 62, 862);
    ctx.fillStyle = "#FAFAFA";
    ctx.font = "600 22px monospace";
    ctx.fillText(personal.idCard.idNumber, 62, 896);

    ctx.fillStyle = "#71717A";
    ctx.font = "500 17px monospace";
    ctx.fillText("CLEARANCE", 62, 954);
    ctx.fillStyle = "#67E8F9";
    ctx.font = "600 20px monospace";
    ctx.fillText(personal.idCard.clearance, 62, 988);

    ctx.fillStyle = "#71717A";
    ctx.font = "500 17px monospace";
    ctx.fillText("VALID", 62, 1044);
    ctx.fillStyle = "#D4D4D8";
    ctx.font = "600 20px monospace";
    ctx.fillText(personal.idCard.issued, 62, 1076);

    // Deterministic QR Pattern
    const qrX = 528;
    const qrY = 852;
    const cell = 14;
    ctx.fillStyle = "#FAFAFA";
    ctx.beginPath();
    ctx.roundRect(qrX - 12, qrY - 12, cell * 12 + 24, cell * 12 + 24, 14);
    ctx.fill();

    ctx.fillStyle = "#09090B";
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 12; c++) {
        const isCorner =
          (r < 3 && c < 3) || (r < 3 && c > 8) || (r > 8 && c < 3);
        const hash = ((r * 31 + c * 17 + r * c * 7) % 11) > 4;
        if (isCorner || hash) {
          ctx.fillRect(qrX + c * cell, qrY + r * cell, cell - 1.5, cell - 1.5);
        }
      }
    }
  } else {
    // BACK FACE
    const glow = ctx.createRadialGradient(384, 490, 20, 384, 490, 320);
    glow.addColorStop(0, "rgba(34, 211, 238, 0.2)");
    glow.addColorStop(0.55, "rgba(52, 211, 153, 0.08)");
    glow.addColorStop(1, "rgba(9, 9, 11, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 768, 1152);

    ctx.fillStyle = "#71717A";
    ctx.font = "600 19px monospace";
    ctx.textAlign = "center";
    ctx.fillText("VERIFIED CREDENTIAL • REVERSE", 384, 154);

    // Starburst Emblem
    ctx.save();
    ctx.translate(384, 470);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FAFAFA";
    ctx.beginPath();
    ctx.moveTo(0, -125);
    ctx.quadraticCurveTo(18, -18, 125, 0);
    ctx.quadraticCurveTo(18, 18, 0, 125);
    ctx.quadraticCurveTo(-18, 18, -125, 0);
    ctx.quadraticCurveTo(-18, -18, 0, -125);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#09090B";
    ctx.font = "700 44px monospace";
    ctx.fillText(personal.monogram, 0, 16);
    ctx.restore();

    ctx.fillStyle = "#FAFAFA";
    ctx.font = "italic 46px Georgia, serif";
    ctx.fillText(personal.name, 384, 710);

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "500 21px monospace";
    ctx.fillText(personal.idCard.department.toUpperCase(), 384, 762);
    ctx.fillText("DIGOS CITY • DAVAO DEL SUR, PH", 384, 800);

    ctx.fillStyle = "#34D399";
    ctx.font = "600 22px monospace";
    ctx.fillText(personal.email, 384, 868);

    // Barcode Strip
    const barStartX = 144;
    const barY = 942;
    ctx.fillStyle = "rgba(250,250,250,0.85)";
    for (let i = 0; i < 48; i++) {
      const w = i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 2;
      ctx.fillRect(barStartX + i * 10, barY, w, 78);
    }

    ctx.fillStyle = "#71717A";
    ctx.font = "500 18px monospace";
    ctx.fillText(personal.idCard.qrCodeSeed, 384, 1058);
    ctx.textAlign = "left";
  }
}

function createCardFaceTexture(side: "front" | "back"): {
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1152;
  drawCardFaceCanvas(canvas, side, null);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return { canvas, texture };
}

interface BadgeMeshProps {
  flipped: boolean;
  dragTilt: { x: number; y: number };
  isDragging: boolean;
}

function HangingBadgeMesh({ flipped, dragTilt, isDragging }: BadgeMeshProps) {
  const pivotRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Group>(null);

  const frontAsset = useMemo(() => createCardFaceTexture("front"), []);
  const backAsset = useMemo(() => createCardFaceTexture("back"), []);

  useEffect(() => {
    const src = portfolioData.personal.portraitImage;
    if (!src) return;
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      drawCardFaceCanvas(frontAsset.canvas, "front", img);
      frontAsset.texture.needsUpdate = true;
    };
    img.src = src;
    return () => {
      active = false;
    };
  }, [frontAsset]);

  const frontTexture = frontAsset.texture;
  const backTexture = backAsset.texture;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (pivotRef.current) {
      const targetSwingZ = isDragging
        ? THREE.MathUtils.clamp(-dragTilt.x * 0.28, -0.35, 0.35)
        : Math.sin(t * 1.15) * 0.045;
      const targetSwingX = isDragging
        ? THREE.MathUtils.clamp(dragTilt.y * 0.2, -0.25, 0.25)
        : Math.cos(t * 0.9) * 0.03;

      pivotRef.current.rotation.z = THREE.MathUtils.lerp(
        pivotRef.current.rotation.z,
        targetSwingZ,
        dt * 7
      );
      pivotRef.current.rotation.x = THREE.MathUtils.lerp(
        pivotRef.current.rotation.x,
        targetSwingX,
        dt * 7
      );
    }

    if (cardRef.current) {
      const baseFlipY = flipped ? Math.PI : 0;
      const targetY =
        baseFlipY +
        (isDragging ? dragTilt.x * 0.85 : Math.sin(t * 0.75) * 0.14);
      const targetX = isDragging ? dragTilt.y * 0.35 : 0;

      cardRef.current.rotation.y = THREE.MathUtils.lerp(
        cardRef.current.rotation.y,
        targetY,
        dt * 6.5
      );
      cardRef.current.rotation.x = THREE.MathUtils.lerp(
        cardRef.current.rotation.x,
        targetX,
        dt * 6.5
      );
    }
  });

  return (
    <group ref={pivotRef} position={[0, 2.55, 0]}>
      {/* Lanyard Woven Strap */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[0.24, 1.35, 0.03]} />
        <meshStandardMaterial color="#18181D" roughness={0.85} metalness={0.1} />
      </mesh>
      {/* Subtle Emerald Lanyard Stitch Line */}
      <mesh position={[0, -0.65, 0.018]}>
        <boxGeometry args={[0.02, 1.3, 0.005]} />
        <meshStandardMaterial color="#34D399" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Metallic Clasp Hardware */}
      <mesh position={[0, -1.36, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.16, 20]} />
        <meshStandardMaterial color="#D4D4D8" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.52, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.11, 0.028, 12, 24]} />
        <meshStandardMaterial color="#E4E4E7" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* Card Group */}
      <group ref={cardRef} position={[0, -2.95, 0]}>
        {/* Card Core Body */}
        <RoundedBox args={[2.3, 3.45, 0.07]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#141419" metalness={0.35} roughness={0.45} />
        </RoundedBox>

        {/* Front Face */}
        <mesh position={[0, 0, 0.038]}>
          <planeGeometry args={[2.22, 3.36]} />
          <meshStandardMaterial
            map={frontTexture}
            roughness={0.38}
            metalness={0.12}
          />
        </mesh>

        {/* Back Face */}
        <mesh position={[0, 0, -0.038]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.22, 3.36]} />
          <meshStandardMaterial
            map={backTexture}
            roughness={0.38}
            metalness={0.12}
          />
        </mesh>
      </group>
    </group>
  );
}

interface LanyardSceneProps {
  flipped: boolean;
  onToggleFlip: () => void;
}

export default function LanyardScene({ flipped, onToggleFlip }: LanyardSceneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragTilt, setDragTilt] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 8) {
      dragStartRef.current.moved = true;
    }
    setDragTilt({
      x: THREE.MathUtils.clamp(dx / 120, -1.2, 1.2),
      y: THREE.MathUtils.clamp(dy / 140, -1.0, 1.0),
    });
  };

  const handlePointerUp = () => {
    if (dragStartRef.current && !dragStartRef.current.moved) {
      onToggleFlip();
    }
    setIsDragging(false);
    setDragTilt({ x: 0, y: 0 });
    dragStartRef.current = null;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="h-full w-full cursor-grab active:cursor-grabbing touch-none select-none"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, -0.35, 5.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FAFAFA" />
        <directionalLight position={[-4, -2, 3]} intensity={0.65} color="#34D399" />
        <pointLight position={[0, 2, 4]} intensity={0.8} color="#67E8F9" />
        <HangingBadgeMesh
          flipped={flipped}
          dragTilt={dragTilt}
          isDragging={isDragging}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
