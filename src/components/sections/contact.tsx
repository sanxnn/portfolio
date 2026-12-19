"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealText, BoldReveal, ParallaxText } from "@/components/ui/animated-text";
import ParticleGrid from "@/components/ui/particle-grid";

interface Props { lang: "en" | "id" }

const links = [
  { label: "GitHub",      href: "https://github.com/sanxnn",        desc_en: "Source code & projects", desc_id: "Kode & proyek" },
  { label: "LinkedIn",    href: "https://linkedin.com",              desc_en: "Professional network",   desc_id: "Jaringan profesional" },
  { label: "kliniksintak",href: "https://kliniksintak.com",          desc_en: "Coding help service",    desc_id: "Jasa joki coding" },
  { label: "Email",       href: "mailto:hasan@example.com",         desc_en: "Direct contact",         desc_id: "Kontak langsung" },
];

export default function Contact({ lang }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative px-6 py-40 overflow-hidden" style={{ background: "var(--muted)" }}>
      <ParticleGrid density={56} />

      <div className="mx-auto max-w-5xl w-full relative z-10">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.35em] mb-6"
          style={{ color: "var(--muted-foreground)" }}>
          {lang === "id" ? "04 — Kontak" : "04 — Contact"}
        </motion.p>

        <div className="mb-16 max-w-3xl">
          <ParallaxText speed={0.15}>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]"
              style={{ color: "var(--foreground)" }}>
              <BoldReveal text={
                lang === "id"
                  ? "Ada **proyek?** Mau ngobrol soal **sistem** atau sekadar **kenalan?**"
                  : "Have a **project?** Want to talk **systems** or just **say hi?**"
              } />
            </h2>
          </ParallaxText>
        </div>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm leading-relaxed max-w-md mb-14"
          style={{ color: "var(--muted-foreground)" }}>
          {lang === "id"
            ? "Terbuka untuk kolaborasi, proyek freelance, diskusi teknis, atau sekadar kenalan. Jember-based, remote-friendly."
            : "Open to collaborations, freelance work, technical discussions, or just saying hi. Jember-based, remote-friendly."}
        </motion.p>

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 gap-3 max-w-lg mb-24">
          {links.map((l, i) => (
            <motion.a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              className="group flex items-center justify-between p-4 rounded-xl border transition-all hover:scale-[1.02]"
              style={{ borderColor: "var(--border)", background: "var(--bg)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--foreground)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{l.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                  {lang === "id" ? l.desc_id : l.desc_en}
                </p>
              </div>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                style={{ color: "var(--muted-foreground)" }} />
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="pt-8 border-t flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderColor: "var(--border)" }}>
          <div>
            <span className="text-xs font-mono font-medium block" style={{ color: "var(--foreground)" }}>
              sanxnn · Muhammad Hasan Al Bukhori
            </span>
            <span className="text-[10px] font-mono mt-1 block" style={{ color: "var(--muted-foreground)" }}>
              D4 Teknik Informatika · Politeknik Negeri Jember
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
              Jember, East Java 🇮🇩
            </span>
            <span className="text-[10px] font-mono" style={{ color: "var(--muted-foreground)" }}>
              © {new Date().getFullYear()}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}