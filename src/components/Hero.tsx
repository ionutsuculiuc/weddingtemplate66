"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { OrnamentDivider, CrownOrnament } from "./Ornament";

const WEDDING_DATE = new Date("2026-09-12T16:00:00");

function getTimeLeft() {
  const now = new Date();
  const diff = WEDDING_DATE.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-gold/20 bg-cream-light/40 sm:h-20 sm:w-20">
        <span className="countdown-value font-heading text-2xl font-bold text-gold sm:text-4xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="engraved mt-2 text-xs sm:text-sm">{label}</span>
    </div>
  );
}

/* Fade-in + rise animation preset */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const, delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    transition: { duration: 1.2, ease: "easeOut" as const, delay },
  }),
};

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="relative flex flex-col items-center">
        {/* --- Phase 1: Names (appear first) --- */}
        <motion.h1
          className="font-heading text-5xl font-bold leading-tight sm:text-7xl md:text-8xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
        >
          <span className="gold-text">Alexandra</span>
        </motion.h1>

        <motion.span
          className="my-2 font-script text-4xl text-gold/60 sm:my-3 sm:text-5xl"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={0.8}
        >
          &amp;
        </motion.span>

        <motion.h1
          className="font-heading text-5xl font-bold leading-tight sm:text-7xl md:text-8xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
        >
          <span className="gold-text">Andrei</span>
        </motion.h1>

        {/* --- Phase 2: Surrounding elements (appear after names) --- */}
        <motion.div
          className="order-first flex flex-col items-center"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={1.6}
        >
          <CrownOrnament className="mb-4" />
          <p className="engraved mb-2 text-sm sm:text-base">
            Vă invităm la nunta noastră
          </p>
          <OrnamentDivider className="py-3" />
        </motion.div>

        <motion.div
          className="flex flex-col items-center"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={1.8}
          style={{ order: 10 }}
        >
          <OrnamentDivider className="py-3" />
          <p className="engraved text-sm sm:text-base">12 Septembrie 2026</p>
        </motion.div>

        <motion.div
          className="mt-10 flex gap-3 sm:gap-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2.2}
          style={{ order: 11 }}
        >
          {mounted ? (
            <>
              <CountdownUnit value={timeLeft.days} label="Zile" />
              <CountdownUnit value={timeLeft.hours} label="Ore" />
              <CountdownUnit value={timeLeft.minutes} label="Min" />
              <CountdownUnit value={timeLeft.seconds} label="Sec" />
            </>
          ) : (
            <div className="h-24 sm:h-28" />
          )}
        </motion.div>

        <motion.div
          className="mt-14 flex flex-col items-center gap-2"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          custom={2.8}
          style={{ order: 12 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brown-light/40">
            Scroll
          </span>
          <div className="h-8 w-px animate-pulse bg-gradient-to-b from-gold/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
