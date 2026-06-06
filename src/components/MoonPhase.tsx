"use client";

import React, { useEffect, useRef } from 'react';

interface MoonPhaseProps {
  hijriDay: number;
}

export const MoonPhase: React.FC<MoonPhaseProps> = ({ hijriDay }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 170;
    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 8;

    // The phase calculation: 1 to 29.53 days
    const phase = hijriDay / 29.53;
    const p = phase % 1;

    // Draw full moon base with gradient
    const grad = ctx.createRadialGradient(cx - 20, cy - 20, 10, cx, cy, r);
    grad.addColorStop(0, "#FCEAB2");
    grad.addColorStop(0.6, "#F7D47A");
    grad.addColorStop(1, "#8A6F20");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Dark overlay for phases
    ctx.fillStyle = "#13130D"; // Deep charcoal background color
    const x = Math.cos(p * Math.PI * 2) * r;
    
    ctx.beginPath();
    if (p < 0.5) {
      ctx.arc(cx + x, cy, r, 0, Math.PI * 2);
    } else {
      ctx.arc(cx - x, cy, r, 0, Math.PI * 2);
    }
    
    ctx.globalCompositeOperation = "source-atop";
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

  }, [hijriDay]);

  return (
    <div className="relative w-[170px] h-[170px]">
      <div className="absolute inset-[-18px] rounded-full bg-[radial-gradient(circle,rgba(247,212,122,0.2)_0%,transparent_70%)] animate-glow-pulse pointer-events-none" />
      <canvas ref={canvasRef} className="rounded-full block" />
    </div>
  );
};
