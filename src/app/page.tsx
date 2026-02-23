"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Invitation from "@/components/Invitation";
import EventDetails from "@/components/EventDetails";
import RsvpForm from "@/components/RsvpForm";
import { OrnamentSmall, PageFrame } from "@/components/Ornament";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll(".fade-section").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Frame fades in after the names */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 1.4 }}
      >
        <PageFrame />
      </motion.div>

      <main className="relative">
        <div className="relative">
          <Hero />
          <Invitation />
          <EventDetails />
          <RsvpForm />

          <footer className="py-12 text-center">
            <OrnamentSmall />
            <p className="font-script text-2xl text-gold/40">
              Alexandra & Andrei
            </p>
            <p className="engraved mt-2 text-xs">12 Septembrie 2026</p>
          </footer>
        </div>
      </main>
    </>
  );
}
