"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { BoldReveal, ParallaxText, ParallaxCard } from "@/components/ui/animated-text";

interface Props { lang: "en" | "id" }

const timeline = [
  {
    year: "2025 — now", type: "edu",
    role_en: "D4 Informatics · Politeknik Negeri Jember",
    role_id: "D4 Teknik Informatika · Politeknik Negeri Jember",
    items_en: ["siprespro — attendance system", "url-lookup — WHOIS tools", "perpus-jti — library management", "company profile HMJTI"],
    items_id: ["siprespro — sistem presensi", "url-lookup — tools WHOIS", "perpus-jti — manajemen perpus", "company profile HMJTI"],
  },
  {
    year: "Apr — Sep 2024", type: "work",
    role_en: "Intern · PT Universal Big Data, Malang",
    role_id: "Magang · PT Universal Big Data, Malang",
    items_en: ["eschool.ac.id — school platform", "nobox.ai — AI platform", "masjidina.com — mosque management"],
    items_id: ["eschool.ac.id — platform sekolah", "nobox.ai — platform AI", "masjidina.com — manajemen masjid"],
  },
  {
    year: "2024 — now", type: "work",
    role_en: "Freelance WiFi Technician · zaha.net, Balung Lor",
    role_id: "Teknisi WiFi Freelance · zaha.net, Balung Lor",
    items_en: ["Field technician & server setup", "Network infrastructure management"],
    items_id: ["Teknisi lapangan & setup server", "Manajemen infrastruktur jaringan"],
  },
  {
    year: "2025 — now", type: "work",
    role_en: "Founder · kliniksintak (coding help service)",
    role_id: "Pendiri · kliniksintak (jasa joki coding)",
    items_en: ["Running a student coding assistance service"],
    items_id: ["Menjalankan jasa bantuan coding untuk mahasiswa"],
  },
  {
    year: "2023 — 2025", type: "edu",
    role_en: "RPL · SMK PGRI 05 Jember",
    role_id: "RPL · SMK PGRI 05 Jember",
    items_en: ["E-PERPUS · e-point · IT-Show", "API kasir · mini gallery · PPDB", "Prima Hotel · Prima Qur'an (Flutter)"],
    items_id: ["E-PERPUS · e-point · IT-Show", "API kasir · mini gallery · PPDB", "Prima Hotel · Prima Qur'an (Flutter)"],
  },
];

const stats = [
  { value: "3+", en: "Years Active", id: "Tahun Aktif" },
  { value: "20+", en: "Projects", id: "Proyek" },
  { value: "15+", en: "Technologies", id: "Teknologi" },
];

export default function About({ lang }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.7], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative px-6 py-40 overflow-hidden">
      {/* Subtle bg grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="mx-auto max-w-5xl w-full relative">

        <motion.p initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.35em] mb-12"
          style={{ color: "var(--muted-foreground)" }}>
          {lang === "id" ? "01 — Tentang" : "01 — About"}
        </motion.p>

        {/* Hero paragraph with BoldReveal + parallax */}
        <div className="mb-24 max-w-3xl">
          <ParallaxText speed={0.18}>
            <div className="text-2xl md:text-3xl leading-[1.55] font-light">
              <BoldReveal text={
                lang === "id"
                  ? "Alias **sanxnn.** Saya **membangun sistem backend,** mengelola **infrastruktur server,** dan senang menggali hal-hal teknis sampai ke **akarnya.** Jember-based, **remote-friendly.**"
                  : "Known as **sanxnn.** I **build backend systems,** manage **server infrastructure,** and enjoy digging into technical things down to the **roots.** Jember-based, **remote-friendly.**"
              } />
            </div>
          </ParallaxText>
        </div>

        {/* Stats with staggered parallax */}
        <div className="grid grid-cols-3 gap-8 mb-32">
          {stats.map((s, i) => (
            <ParallaxCard key={s.value} speed={0.08 + i * 0.06}>
              <motion.div
                initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              >
                <div className="text-5xl font-semibold tracking-tight mb-2" style={{ color: "var(--foreground)" }}>{s.value}</div>
                <div className="w-8 h-px mb-3" style={{ background: "var(--border)" }} />
                <div className="text-[10px] uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
                  {lang === "id" ? s.id : s.en}
                </div>
              </motion.div>
            </ParallaxCard>
          ))}
        </div>

        {/* Timeline heading */}
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
          className="text-[10px] uppercase tracking-[0.35em] mb-10" style={{ color: "var(--muted-foreground)" }}>
          {lang === "id" ? "Perjalanan" : "Timeline"}
        </motion.p>

        {/* Timeline */}
        <div className="relative pl-8">
          {/* Animated vertical line */}
          <div className="absolute left-1.25 top-0 bottom-0 w-px overflow-hidden"
            style={{ background: "var(--border)", opacity: 0.3 }}>
            <motion.div className="w-full origin-top" style={{ height: lineHeight, background: "var(--foreground)" }} />
          </div>

          <div className="space-y-0">
            {timeline.map((t, i) => (
              <motion.div key={`${t.year}-${i}`}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.3 + i * 0.14 }}
                className="relative pb-12 last:pb-0"
              >
                {/* Dot */}
                <div className="absolute -left-8 top-1 w-2.75 h-2.75 rounded-full border-2 transition-colors"
                  style={{
                    background: t.type === "edu" ? "var(--foreground)" : "var(--muted)",
                    borderColor: "var(--bg)",
                    boxShadow: `0 0 0 1px var(--border)`,
                  }}
                />

                <div className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-10">
                  <div className="pt-0.5">
                    <span className="text-[10px] font-mono block mb-2" style={{ color: "var(--muted-foreground)" }}>{t.year}</span>
                    <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
                      style={{
                        borderColor: "var(--border)",
                        color: t.type === "edu" ? "var(--foreground)" : "var(--muted-foreground)",
                        background: t.type === "edu" ? "var(--muted)" : "transparent",
                      }}>
                      {t.type === "edu" ? (lang === "id" ? "Pendidikan" : "Education") : (lang === "id" ? "Kerja" : "Work")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-3" style={{ color: "var(--foreground)" }}>
                      {lang === "id" ? t.role_id : t.role_en}
                    </p>
                    <ul className="space-y-1.5">
                      {(lang === "id" ? t.items_id : t.items_en).map((item) => (
                        <li key={item} className="text-xs font-mono flex items-start gap-2.5"
                          style={{ color: "var(--muted-foreground)" }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                            style={{ background: "var(--muted-foreground)", opacity: 0.5 }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Side projects */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-24 pt-10 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-[10px] uppercase tracking-[0.35em] mb-5" style={{ color: "var(--muted-foreground)" }}>
            {lang === "id" ? "Proyek Sampingan" : "Side Projects"}
          </p>
          <div className="flex flex-wrap gap-2">
            {["sanxnn-bot (WA Bot)", "uptime-server (monitoring)", "IOT Smart Door Lock", "herolabs (tools collection)", "Mini Server + Proxmox"].map((item) => (
              <span key={item} className="text-xs font-mono px-3 py-1.5 rounded-full border transition-colors hover:border-zinc-400 cursor-default"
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