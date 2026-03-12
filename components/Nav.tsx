"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b border-white/10 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.5)]" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 font-cinzel text-xl tracking-[0.2em] text-[var(--ev-gold)]">
          EVETERO
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 sm:gap-x-4">
          <Link href="/heroes" className="text-sm text-white/75 transition hover:text-white">
            Heroes
          </Link>
          <Link href="/press" className="text-sm text-white/75 transition hover:text-white">
            Press
          </Link>
          <Link href="/kickstarter" className="text-sm text-white/75 transition hover:text-white">
            Kickstarter
          </Link>
          <a href="#community" className="text-sm text-white/75 transition hover:text-white">
            Discord
          </a>
          <a
            href="#final-cta"
            className="rounded-full bg-[var(--ev-gold)] px-4 py-2 text-sm font-semibold text-[#120f05] transition hover:brightness-110"
          >
            Get Early Access
          </a>
        </div>
      </div>
    </nav>
  );
}
