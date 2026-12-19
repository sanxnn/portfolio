"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Globe, X, ChevronRight } from "lucide-react";

const sections = [
  { id: "home",     label: "Home",     labelId: "Beranda"  },
  { id: "about",    label: "About",    labelId: "Tentang"  },
  { id: "projects", label: "Projects", labelId: "Proyek"   },
  { id: "stack",    label: "Stack",    labelId: "Teknologi"},
  { id: "contact",  label: "Contact",  labelId: "Kontak"   },
];

interface MenuButtonProps {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  lang: "en" | "id";
  setLang: (v: "en" | "id") => void;
}

export default function MenuButton({ darkMode, setDarkMode, lang, setLang }: MenuButtonProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuRef = useRef<HTMLDivElement>(null);

  // Detect active section via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const activeLabel = sections.find((s) => s.id === activeSection);
  const displayLabel = lang === "id"
    ? (activeLabel?.labelId ?? "Beranda")
    : (activeLabel?.label ?? "Home");

  return (
    <div ref={menuRef} className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">

      {/* Pill button */}
      <button
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-2.5 backdrop-blur-md bg-zinc-900/80 text-zinc-200 text-xs tracking-widest uppercase transition-all duration-300 overflow-hidden"
        style={{
          width: open ? "9rem" : hovered ? "8rem" : "6.5rem",
          justifyContent: "center",
        }}
      >
        {/* Active section label — shown when closed */}
        <span
          className="transition-all duration-200 whitespace-nowrap"
          style={{ opacity: open ? 0 : 1 }}
        >
          {displayLabel}
        </span>

        {/* X icon — shown when open */}
        <span
          className="absolute transition-all duration-200"
          style={{ opacity: open ? 1 : 0 }}
        >
          <X size={14} />
        </span>
      </button>

      {/* Dropdown card */}
      <div
        className="mt-3 w-56 rounded-2xl border border-zinc-800 bg-zinc-900/90 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300 origin-top"
        style={{
          opacity: open ? 1 : 0,
          transform: open ? "scaleY(1) translateY(0)" : "scaleY(0.92) translateY(-8px)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {/* Nav sections */}
        <div className="px-2 pt-2 pb-1">
          <p className="px-3 pb-1 text-[10px] tracking-widest uppercase text-zinc-600">
            {lang === "id" ? "Navigasi" : "Navigate"}
          </p>
          {sections.map((s) => {
            const isActive = activeSection === s.id;
            const label = lang === "id" ? s.labelId : s.label;
            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs tracking-wide transition-colors duration-150 group"
                style={{
                  color: isActive ? "#fafafa" : "#71717a",
                  background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                }}
              >
                <span>{label}</span>
                <ChevronRight
                  size={12}
                  className="opacity-0 group-hover:opacity-60 transition-opacity -translate-x-1 group-hover:translate-x-0 duration-150"
                />
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="mx-3 my-1 h-px bg-zinc-800" />

        {/* Controls */}
        <div className="px-2 pb-2">
          <p className="px-3 pb-1 text-[10px] tracking-widest uppercase text-zinc-600">
            {lang === "id" ? "Pengaturan" : "Settings"}
          </p>

          {/* Dark mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-colors duration-150"
          >
            <span className="flex items-center gap-2">
              {darkMode ? <Moon size={13} /> : <Sun size={13} />}
              {lang === "id" ? "Mode Gelap" : "Dark Mode"}
            </span>
            {/* Toggle pill */}
            <div
              className="relative w-8 h-4 rounded-full transition-colors duration-200"
              style={{ background: darkMode ? "#a1a1aa" : "#3f3f46" }}
            >
              <div
                className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all duration-200"
                style={{ left: darkMode ? "18px" : "2px" }}
              />
            </div>
          </button>

          {/* Language */}
          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-colors duration-150"
          >
            <span className="flex items-center gap-2">
              <Globe size={13} />
              {lang === "id" ? "Bahasa" : "Language"}
            </span>
            <span className="text-[10px] tracking-widest border border-zinc-700 rounded-md px-1.5 py-0.5 text-zinc-400">
              {lang === "en" ? "ID" : "EN"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}