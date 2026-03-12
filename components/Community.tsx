"use client";

import { motion } from "framer-motion";

export default function Community() {
  return (
    <section id="community" className="mx-auto w-full max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-cinzel text-3xl text-white sm:text-4xl"
      >
        The Journey Starts Before Launch.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-4 max-w-3xl text-white/80"
      >
        Join the development journey with us. Share feedback, shape systems, and help decide what
        comes next as we build Evetero with the community.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
      >
        <a
          href="#"
          className="rounded-full bg-[var(--ev-purple)] px-6 py-3 font-semibold text-white transition hover:brightness-110"
        >
          Join the Discord
        </a>
        <a
          href="#final-cta"
          className="rounded-full bg-[var(--ev-gold)] px-6 py-3 font-semibold text-[#120f05] transition hover:brightness-110"
        >
          Get Early Access
        </a>
      </motion.div>
      <p className="mt-5 text-[var(--ev-gold)]">🔥 1,000+ players already waiting</p>
    </section>
  );
}
