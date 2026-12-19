"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { RevealText } from "@/components/ui/animated-text";

interface Props { lang: "en" | "id" }

const categories = [
  { en: "Languages",      id: "Bahasa",         items: ["PHP", "JavaScript", "TypeScript", "Python", "Java", "C", "Perl", "Dart", "HTML/CSS"] },
  { en: "Frameworks",     id: "Framework",      items: ["Laravel", "Next.js", "React", "Node.js", "Django", "Flask", "FastAPI", "Flutter", "Socket.io"] },
  { en: "Infrastructure", id: "Infrastruktur",  items: ["Linux", "Docker", "Nginx", "Apache", "Proxmox", "Debian", "LXC", "Portainer", "Nginx Proxy Manager", "Cloudflare Tunnel", "Uptime Kuma"] },
  { en: "Networking",     id: "Jaringan",       items: ["Mikrotik", "Wireguard", "VLAN", "pfSense", "TCP/IP"] },
  { en: "Databases",      id: "Basis Data",     items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite"] },
  { en: "Tools & Other",  id: "Alat & Lainnya", items: ["Git", "VS Code", "Postman", "GitHub Actions", "Filament"] },
];

export default function Stack({ lang }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative px-6 py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.04,
        }}
      />

      <div className="mx-auto max-w-5xl w-full relative">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.35em] mb-6"
          style={{ color: "var(--muted-foreground)" }}>
          {lang === "id" ? "03 — Teknologi" : "03 — Stack"}
        </motion.p>

        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "var(--foreground)" }}>
            <RevealText text={lang === "id" ? "Apa yang saya gunakan." : "What I work with."} delay={0.1} />
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-14">
          {categories.map((cat, ci) => (
            <motion.div key={cat.en}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 + ci * 0.09 }}
            >
              <div className="flex items-center gap-3 mb-5 pb-3 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="text-[10px] uppercase tracking-widest font-medium" style={{ color: "var(--foreground)" }}>
                  {lang === "id" ? cat.id : cat.en}
                </span>
              </div>
              <ul className="space-y-2.5">
                {cat.items.map((item, ii) => (
                  <motion.li key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.15 + ci * 0.07 + ii * 0.05 }}
                    className="flex items-center gap-2.5 text-xs font-mono group cursor-default"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <span className="w-1 h-1 rounded-full shrink-0 transition-colors"
                      style={{ background: "var(--border)" }} />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Experience tags */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-20 pt-10 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-[10px] uppercase tracking-[0.35em] mb-5" style={{ color: "var(--muted-foreground)" }}>
            {lang === "id" ? "Pengalaman" : "Experience"}
          </p>
          <div className="flex flex-wrap gap-2">
            {[
               "Software Developer Intern · UBIG",
              "Project Manager · SIPRESPRO",
              lang === "id" ? "Mentor · SMK PGRI 05 Jember" : "Student mentor · SMK PGRI 05 Jember",
              lang === "id" ? "Juara 3 · TIF Exhibition" : "Third place · TIF Exhibition",
              "Homelab · Proxmox",
            ].map((item) => (
              <span key={item} className="text-xs font-mono px-3 py-1.5 rounded-full border transition-colors cursor-default"
                style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "var(--muted)" }}>
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}