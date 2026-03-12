"use client";

import { motion } from "framer-motion";

export default function TrailerSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-cinzel text-3xl text-[var(--ev-gold)] sm:text-4xl"
      >
        Stop The Corruption. Lead Your Heroes.
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-8 flex aspect-video w-full items-center justify-center rounded-xl border-2 border-[var(--ev-gold)] bg-[#12121d]"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--ev-gold)] text-2xl text-[var(--ev-gold)]">
            ▶
          </div>
          <p className="font-cinzel text-lg text-white">Gameplay Trailer Coming Soon</p>
        </div>
      </motion.div>
    </section>
  );
}
