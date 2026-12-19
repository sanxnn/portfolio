"use client";

import { useEffect, useRef } from "react";

interface Props {
  className?: string;
  dotColor?: string;
  particleColor?: string;
  density?: number;
}

export default function ParticleGrid({
  className = "",
  density = 40,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      alpha: number; size: number;
      life: number; maxLife: number;
    }

    const particles: Particle[] = [];

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * window.devicePixelRatio;
      canvas.height = H * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const spawnParticle = () => {
      const cols = Math.floor(W / density);
      const rows = Math.floor(H / density);
      const ci = Math.floor(Math.random() * cols);
      const ri = Math.floor(Math.random() * rows);
      const maxLife = 120 + Math.random() * 180;
      particles.push({
        x: ci * density + density / 2,
        y: ri * density + density / 2,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: 0,
        size: 1.5 + Math.random() * 2,
        life: 0,
        maxLife,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const dark = isDark();

      // Draw dot grid
      const dotAlpha = dark ? 0.12 : 0.1;
      ctx.fillStyle = dark ? `rgba(255,255,255,${dotAlpha})` : `rgba(0,0,0,${dotAlpha})`;
      const cols = Math.floor(W / density);
      const rows = Math.floor(H / density);
      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath();
          ctx.arc(c * density, r * density, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Spawn
      if (Math.random() < 0.08) spawnParticle();

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        p.alpha = progress < 0.2
          ? progress / 0.2
          : progress > 0.8
            ? 1 - (progress - 0.8) / 0.2
            : 1;

        const baseAlpha = dark ? 0.7 : 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(255,255,255,${p.alpha * baseAlpha})`
          : `rgba(30,30,30,${p.alpha * baseAlpha})`;
        ctx.fill();

        if (p.life >= p.maxLife) particles.splice(i, 1);
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}