"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RevealText, ParallaxCard, ParallaxScale } from "@/components/ui/animated-text";

interface Props { lang: "en" | "id" }

const groups = [
  {
    org: "Politeknik Negeri Jember",
    period: "2025 — sekarang",
    type_en: "Higher Education", type_id: "Pendidikan Tinggi",
    desc_en: "Current studies in D4 Informatics — building systems for real campus needs.",
    desc_id: "Studi D4 Teknik Informatika — membangun sistem untuk kebutuhan nyata kampus.",
    accent: "#18181b",
    projects: [
      { title: "siprespro", stack: ["Laravel", "MySQL", "Tailwind"],
        en: "Attendance system — real-time presence tracking with role-based access control.",
        id: "Sistem presensi — tracking kehadiran real-time dengan kontrol akses berbasis role." },
      { title: "url-lookup", stack: ["Node.js", "React"],
        en: "WHOIS lookup tool — domain, IP, and DNS query in one interface.",
        id: "Tools WHOIS lookup — query domain, IP, dan DNS dalam satu interface." },
      { title: "perpus-jti", stack: ["Laravel", "MySQL"],
        en: "Library management for JTI — catalog, borrowing, and return tracking.",
        id: "Manajemen perpus JTI — katalog, peminjaman, dan pengembalian." },
      { title: "Company Profile HMJTI", stack: ["Next.js", "Tailwind"],
        en: "Official web presence for the Informatics student organization.",
        id: "Website resmi himpunan mahasiswa Teknik Informatika." },
    ],
  },
  {
    org: "PT Universal Big Data",
    period: "Apr — Sep 2024",
    type_en: "Internship · Malang", type_id: "Magang · Malang",
    desc_en: "6-month internship working on production-grade platforms — backend, infra, deployment.",
    desc_id: "Magang 6 bulan mengerjakan platform production — backend, infrastruktur, deployment.",
    accent: "#27272a",
    projects: [
      { title: "eschool.ac.id", stack: ["PHP", "MySQL", "Linux"],
        en: "School management platform — backend systems and server infrastructure.",
        id: "Platform manajemen sekolah — sistem backend dan infrastruktur server." },
      { title: "nobox.ai", stack: ["Python", "Docker", "Nginx"],
        en: "AI platform — backend architecture and deployment pipeline contribution.",
        id: "Platform AI — kontribusi ke arsitektur backend dan pipeline deployment." },
      { title: "masjidina.com", stack: ["Laravel", "MySQL"],
        en: "Mosque management — prayer schedules, events, and community announcements.",
        id: "Manajemen masjid — jadwal sholat, acara, dan pengumuman komunitas." },
    ],
  },
  {
    org: "SMK PGRI 05 Jember",
    period: "2023 — 2025",
    type_en: "Vocational School · RPL", type_id: "SMK · Rekayasa Perangkat Lunak",
    desc_en: "8 projects across web, mobile, and desktop — from library systems to Flutter apps.",
    desc_id: "8 proyek mencakup web, mobile, dan desktop — dari sistem perpus hingga aplikasi Flutter.",
    accent: "#3f3f46",
    projects: [
      { title: "E-PERPUS", stack: ["PHP", "MySQL", "Bootstrap"],
        en: "Library management — full CRUD, member management, borrowing workflow.",
        id: "Manajemen perpustakaan — full CRUD, manajemen anggota, alur peminjaman." },
      { title: "e-point", stack: ["Laravel", "MySQL"],
        en: "Student violation tracking — point system for school discipline management.",
        id: "Tracking pelanggaran siswa — sistem poin untuk manajemen kedisiplinan sekolah." },
      { title: "Prima Hotel", stack: ["Laravel", "Tailwind"],
        en: "Hotel landing page + room reservation system — client project.",
        id: "Landing page hotel + sistem reservasi kamar — proyek klien." },
      { title: "PPDB SMK PGRI 05", stack: ["PHP", "MySQL"],
        en: "New student admissions — registration, document upload, selection flow.",
        id: "PPDB — registrasi, upload dokumen, alur seleksi penerimaan siswa baru." },
      { title: "Prima Qur'an", stack: ["Flutter", "Dart"],
        en: "Qur'an reading app — surah list, ayat display, audio murottal playback.",
        id: "Aplikasi baca Qur'an — daftar surah, tampilan ayat, audio murottal." },
      { title: "IT-Show", stack: ["HTML", "CSS", "JS"],
        en: "Company profile for IT training — responsive and animated landing page.",
        id: "Company profile pelatihan IT — landing page responsif dan animasi." },
    ],
  },
];

function GroupSection({ group, lang }: { group: typeof groups[0]; lang: "en" | "id"; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="mb-32 last:mb-0">
      {/* Group header — desc left, visual right */}
      <div className="grid md:grid-cols-2 gap-10 items-start mb-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] font-mono mb-3 block" style={{ color: "var(--muted-foreground)" }}>
            {group.period}
          </span>
          <span className="text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full border mb-4 inline-block"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>
            {lang === "id" ? group.type_id : group.type_en}
          </span>
          <h3 className="text-2xl font-semibold tracking-tight mb-4" style={{ color: "var(--foreground)" }}>
            {group.org}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {lang === "id" ? group.desc_id : group.desc_en}
          </p>
        </motion.div>

        {/* Visual card — parallax */}
        <ParallaxCard speed={0.14}>
          <ParallaxScale>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="aspect-video rounded-2xl overflow-hidden relative border"
              style={{ borderColor: "var(--border)", background: "var(--muted)" }}
            >
              {/* Grid pattern inside card */}
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <span className="text-xs font-mono font-medium" style={{ color: "var(--foreground)" }}>{group.org}</span>
                <div className="flex gap-1.5 flex-wrap justify-center max-w-50">
                  {group.projects.slice(0, 3).map((p) => (
                    <span key={p.title} className="text-[9px] font-mono px-2 py-0.5 rounded border"
                      style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "var(--bg)" }}>
                      {p.title}
                    </span>
                  ))}
                  {group.projects.length > 3 && (
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded border"
                      style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>
                      +{group.projects.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </ParallaxScale>
        </ParallaxCard>
      </div>

      {/* Project rows */}
      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        {group.projects.map((p, pi) => (
          <motion.div key={p.title}
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.15 + pi * 0.07 }}
            className="group grid grid-cols-[1fr_auto] gap-4 items-start py-5 border-b px-3 -mx-3 rounded-xl transition-all cursor-pointer hover:px-5"
            style={{ borderColor: "var(--border)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--muted)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
          >
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-sm font-mono font-medium transition-colors"
                  style={{ color: "var(--foreground)" }}>
                  {p.title}
                </span>
              </div>
              <p className="text-xs leading-relaxed mb-2.5 max-w-xl" style={{ color: "var(--muted-foreground)" }}>
                {lang === "id" ? p.id : p.en}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded border"
                    style={{ borderColor: "var(--border)", color: "var(--muted-foreground)", background: "var(--muted)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <ArrowUpRight size={14} className="mt-1 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: "var(--muted-foreground)" }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Projects({ lang }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative px-6 py-40 overflow-hidden"
      style={{ background: "var(--muted)" }}>
      {/* Noise-like dot pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="mx-auto max-w-5xl w-full relative">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.35em] mb-6"
          style={{ color: "var(--muted-foreground)" }}>
          {lang === "id" ? "02 — Proyek" : "02 — Projects"}
        </motion.p>

        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: "var(--foreground)" }}>
            <RevealText text={lang === "id" ? "Yang sudah dibuat." : "Things I've built."} delay={0.1} />
          </h2>
        </div>

        {groups.map((group, gi) => (
          <GroupSection key={group.org} group={group} lang={lang} index={gi} />
        ))}
      </div>
    </div>
  );
}