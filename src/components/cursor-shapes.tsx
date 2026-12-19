"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Shape {
  type: "circle" | "triangle" | "square" | "diamond";
  size: number;
  color: string;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
}

const shapes: Shape[] = [
  { type: "circle", size: 140, color: "#FACC15", left: "5%", top: "15%" },
  { type: "triangle", size: 120, color: "#3B82F6", right: "8%", top: "12%" },
  { type: "square", size: 90, color: "#22C55E", right: "15%", top: "40%" },
  { type: "diamond", size: 110, color: "#A855F7", left: "15%", top: "55%" },
  { type: "circle", size: 80, color: "#06B6D4", right: "22%", bottom: "18%" },
  { type: "triangle", size: 100, color: "#EF4444", left: "10%", bottom: "12%" },
  { type: "square", size: 120, color: "#EAB308", right: "8%", bottom: "8%" },
  { type: "circle", size: 60, color: "#FB7185", left: "35%", top: "20%" },
  { type: "circle", size: 70, color: "#14B8A6", right: "35%", top: "25%" },
  { type: "diamond", size: 75, color: "#F97316", left: "40%", bottom: "15%" },
  { type: "square", size: 50, color: "#84CC16", left: "70%", bottom: "25%" },
];

const depthMultipliers = [
  0.06, 0.1, 0.08, 0.12, 0.07, 0.11, 0.09, 0.14, 0.05, 0.13, 0.08,
];

export default function CursorShapes() {
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".floating-shape");

    const handleMouseMove = (e: MouseEvent) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;

      elements.forEach((el, index) => {
        const depth = depthMultipliers[index] ?? 0.08;
        gsap.to(el, {
          x: cx * depth,
          y: cy * depth,
          duration: 1.0,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        elements.forEach((el) => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 2.5,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        });
      }, 1500);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  return (
    <>
      {/* Blobs — absolute, terbatas dalam hero */}
      <div className="absolute inset-0 -z-10 blur-[140px] opacity-30 dark:opacity-40">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-yellow-400" />
        <div className="absolute right-20 top-40 h-72 w-72 rounded-full bg-blue-500" />
        <div className="absolute bottom-10 left-1/2 h-96 w-96 rounded-full bg-green-500" />
      </div>

      {shapes.map((shape, index) => {
        // absolute agar terbatas dalam parent hero, bukan fixed ke viewport
        const style: React.CSSProperties = {
          position: "absolute",
          left: shape.left,
          right: shape.right,
          top: shape.top,
          bottom: shape.bottom,
          zIndex: 10,
        };

        if (shape.type === "circle")
          return (
            <div
              key={index}
              className="floating-shape opacity-50 dark:opacity-60 pointer-events-none"
              style={{
                ...style,
                width: shape.size,
                height: shape.size,
                borderRadius: "9999px",
                backgroundColor: shape.color,
              }}
            />
          );

        if (shape.type === "square")
          return (
            <div
              key={index}
              className="floating-shape opacity-50 dark:opacity-60 pointer-events-none"
              style={{
                ...style,
                width: shape.size,
                height: shape.size,
                backgroundColor: shape.color,
              }}
            />
          );

        if (shape.type === "diamond")
          return (
            <div
              key={index}
              className="floating-shape opacity-50 dark:opacity-60 pointer-events-none"
              style={{
                ...style,
                width: shape.size,
                height: shape.size,
                backgroundColor: shape.color,
                transform: "rotate(45deg)",
              }}
            />
          );

        return (
          <div
            key={index}
            className="floating-shape opacity-50 dark:opacity-60 pointer-events-none"
            style={{
              ...style,
              width: 0,
              height: 0,
              borderLeft: `${shape.size / 2}px solid transparent`,
              borderRight: `${shape.size / 2}px solid transparent`,
              borderBottom: `${shape.size}px solid ${shape.color}`,
            }}
          />
        );
      })}
    </>
  );
}
