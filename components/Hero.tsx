"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-stars relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="hero-overlay absolute inset-0" aria-hidden />
      <div className="relative mx-auto w-full max-w-5xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-cinzel text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          They lost everything. You&apos;ll make them legends.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mx-auto mt-6 max-w-3xl text-base text-white/85 sm:text-lg"
        >
          Lead Mira, Kael, and the others through The Corruption. Evetero is an MMO with real heroes,
          real stories, and rewarding gameplay.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10"
        >
          <a
            href="#final-cta"
            className="inline-flex rounded-full bg-[var(--ev-gold)] px-8 py-4 text-lg font-bold text-[#120f05] transition hover:brightness-110"
          >
            Get Early Access
          </a>
          <p className="mt-4 text-sm text-white/70">Join the waitlist — be first in at launch</p>
        </motion.div>
      </div>
    </section>
  );
}
