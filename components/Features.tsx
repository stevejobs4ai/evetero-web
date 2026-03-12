"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "⚔️",
    title: "Mira lost her father. Kael lost his home. You carry their redemption.",
    body: "Eight heroes, each broken by The Corruption in their own way. Who they become at the end of this — you decide.",
  },
  {
    icon: "📈",
    title: "Train What You Love. Master Everything.",
    body: "Twenty skills — Melee, Magic, Ranged, Fishing, Mining, Smithing, Crafting, Herblore, and more. Each one deep enough to keep you busy for hundreds of hours.",
  },
  {
    icon: "🛡️",
    title: "The Strongest Players Earned It.",
    body: "No gacha. No pay-to-win. Every skill level, every piece of gear, every edge in battle — earned through play. Cosmetics let you show your style. Nothing more.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="rounded-xl border border-white/10 border-t-[3px] border-t-[var(--ev-gold)] bg-white/5 p-6"
          >
            <div className="text-2xl">{feature.icon}</div>
            <h3 className="mt-4 font-cinzel text-xl text-white">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{feature.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
