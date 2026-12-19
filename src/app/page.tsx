"use client";

import { useState, useEffect } from "react";
import Lenis from "lenis";
import MenuButton from "@/components/menu-button";
import BlurEdges from "@/components/ui/blur-edges";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import Stack from "@/components/sections/stack";
import Contact from "@/components/sections/contact";

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<"en" | "id">("en");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    const handle = requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
      cancelAnimationFrame(handle);
    };
  }, []);

  return (
    <main
      style={{ background: "var(--bg)", color: "var(--foreground)" }}
      className="relative antialiased transition-colors duration-500 min-h-screen"
    >
      <BlurEdges />
      <MenuButton
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        lang={lang}
        setLang={setLang}
      />
      <section id="home">
        <Hero lang={lang} />
      </section>
      <section id="about">
        <About lang={lang} />
      </section>
      <section id="projects">
        <Projects lang={lang} />
      </section>
      <section id="stack">
        <Stack lang={lang} />
      </section>
      <section id="contact">
        <Contact lang={lang} />
      </section>
    </main>
  );
}
