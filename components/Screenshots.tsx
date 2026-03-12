"use client";

import { motion } from "framer-motion";

const shots = [
  "Ruined citadel walls under cursed skies",
  "Mira standing against a corrupted warband",
  "Kael crossing the ember marsh at dawn",
  "A final push before The Corruption spreads",
];

export default function Screenshots() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-cinzel text-3xl text-white sm:text-4xl"
      >
        A World Worth Saving.
      </motion.h2>

      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {shots.map((caption, index) => (
          <motion.figure
            key={caption}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="min-w-[85%] snap-start rounded-xl border border-white/10 bg-white/5 p-3 sm:min-w-[48%] lg:min-w-[31%]"
          >
            <div className="aspect-video rounded-lg bg-[#151522]" />
            <figcaption className="mt-3 text-sm text-white/80">{caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
