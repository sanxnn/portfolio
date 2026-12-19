"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

export function RevealText({
  text,
  className = "",
  delay = 0,
  el: El = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  el?: "span" | "p" | "h1" | "h2" | "h3";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const words = text.split(" ");

  return (
    <El ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: "0.3em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "115%", opacity: 0, rotateX: 20 }}
            animate={inView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </El>
  );
}

export function BoldReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  let wordIndex = 0;

  return (
    <span ref={ref} className={className}>
      {parts.map((part, pi) => {
        const isBold = part.startsWith("**") && part.endsWith("**");
        const content = isBold ? part.slice(2, -2) : part;
        return content
          .split(" ")
          .filter(Boolean)
          .map((word) => {
            const wi = wordIndex++;
            return (
              <span
                key={`${pi}-${wi}`}
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  marginRight: "0.28em",
                }}
              >
                <motion.span
                  initial={{ y: "115%", opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: wi * 0.035,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={isBold ? "font-semibold" : ""}
                  style={{
                    color: isBold
                      ? "var(--foreground)"
                      : "var(--muted-foreground)",
                    display: "inline-block",
                  }}
                >
                  {word}
                </motion.span>
              </span>
            );
          });
      })}
    </span>
  );
}

export function ParallaxText({
  children,
  speed = 0.3,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${speed * -80}px`, `${speed * 80}px`],
  );
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export function ParallaxCard({
  children,
  speed = 0.15,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${speed * -100}px`, `${speed * 100}px`],
  );
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export function ParallaxScale({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.04]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0.6],
  );
  return (
    <motion.div ref={ref} style={{ scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
}
