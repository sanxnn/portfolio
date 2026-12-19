"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CursorShapes from "@/components/cursor-shapes";
import ParticleGrid from "@/components/ui/particle-grid";
import { RevealText } from "@/components/ui/animated-text";

interface Props { lang: "en" | "id" }

export default function Hero({ lang }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y = useSpring(rawY, { stiffness: 60, damping: 20 });
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.94]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div ref={ref} className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Particle dot grid background */}
      <ParticleGrid density={48} />

      {/* Cursor shapes */}
      <CursorShapes />

      {/* Radial gradient spotlight */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, var(--bg) 100%)",
        }}
      />

      <motion.div style={{ y, opacity, scale }} className="relative z-20 max-w-4xl text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-6 text-[10px] md:text-[11px] uppercase tracking-[0.35em]"
          style={{ color: "var(--muted-foreground)" }}
        >
          Backend • Infrastructure • Networking • Systems
        </motion.div>

        {/* Main headline */}
        <h1 className="font-semibold leading-[1.08] tracking-tight text-4xl md:text-5xl lg:text-[4.5rem]" style={{ color: "var(--foreground)" }}>
          <RevealText text={lang === "id" ? "MEMBANGUN &" : "I BUILD AND"} delay={0.2} />
          {" "}
          <RevealText text={lang === "id" ? "MERUSAK" : "BREAK"} delay={0.45} />
          <br />
          <span style={{ color: "var(--muted-foreground)" }}>
            <RevealText text={lang === "id" ? "HINGGA MASUK" : "UNTIL IT"} delay={0.65} />
            {" "}
            <RevealText text={lang === "id" ? "AKAL" : "MAKES SENSE"} delay={0.85} />
          </span>
        </h1>

        {/* Name badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-6 inline-flex items-center gap-2"
        >
          <span className="text-xs font-mono px-3 py-1 rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "var(--muted)" }}>
            Muhammad Hasan Al Bukhori · sanxnn
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="mx-auto mt-5 max-w-xl text-sm md:text-base leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          {lang === "id"
            ? "Mahasiswa D4 Teknik Informatika Polije, backend engineer, dan teknisi yang lebih suka paham sistem dari dalam daripada sekadar memakainya."
            : "D4 Informatics student at Polije, backend engineer, and a technician who'd rather understand systems from the inside than just use them."}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <button onClick={() => scrollTo("projects")}
            className="group flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-widest uppercase transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: "var(--foreground)", color: "var(--bg)" }}>
            {lang === "id" ? "LIHAT PROYEK" : "VIEW PROJECTS"}
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>

        {/* Scroll */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ height: [16, 28, 16] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px"
            style={{ background: "var(--border)" }}
          />
          <span className="text-[9px] uppercase tracking-[0.4em]"
            style={{ color: "var(--muted-foreground)", opacity: 0.5 }}>
            scroll
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}