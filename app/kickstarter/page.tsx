"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { FormEvent, useState } from "react";
import Link from "next/link";

const whyColumns = [
  {
    heading: "Fund The Vision",
    body: "Your backing turns Evetero from a solo passion project into a fully realized world. Art, music, voice lines — all unlocked by community support.",
  },
  {
    heading: "Earn Exclusive Rewards",
    body: "Kickstarter backers get cosmetics that will never, ever be available again. Founder's Cloak. Wall of Legends. Your name in the world.",
  },
  {
    heading: "No P2W. Ever.",
    body: "Every reward is cosmetic. The strongest players earned it. That's the promise — and your backing helps us keep it.",
  },
];

const tiers = [
  {
    amount: "$1",
    label: "Supporter",
    perks: ["Credits", "Discord backer role"],
  },
  {
    amount: "$10",
    label: "Early Backer",
    perks: ["Exclusive Founder cosmetic", "Closed beta access", "Credits"],
  },
  {
    amount: "$25",
    label: "Champion",
    perks: ["All above", "Companion cosmetic", "Your name in the game (NPC/gravestone)"],
  },
  {
    amount: "$50",
    label: "Patron",
    perks: ["All above", "Exclusive hero armor set", "Digital art book", "Patron Discord channel"],
  },
];

function EmailForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const isDisabled = !email.trim() || !consent || !ageConfirmed || isSubmitting;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (isDisabled) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent: true, ageConfirmed: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        return;
      }
      setSuccess(true);
    } catch {
      setError("Unable to submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <p className="text-center text-lg text-white">
        You&apos;re on the list! We&apos;ll notify you the moment we go live. 🎉
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="w-full rounded-full border border-white/20 bg-[#10101a] px-5 py-3 text-white outline-none placeholder:text-white/45 focus:border-[var(--ev-gold)]"
      />
      <label className="flex items-start gap-2 text-sm text-white/80">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#10101a]"
        />
        <span>
          I agree to receive launch updates from Evetero. I can unsubscribe at any time. Read our{" "}
          <Link href="/privacy" className="text-[var(--ev-gold)] hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      <label className="flex items-start gap-2 text-sm text-white/80">
        <input
          type="checkbox"
          checked={ageConfirmed}
          onChange={(e) => setAgeConfirmed(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#10101a]"
        />
        <span>I confirm I am 13 years of age or older</span>
      </label>
      <button
        type="submit"
        disabled={isDisabled}
        className="w-full rounded-full bg-[var(--ev-gold)] px-6 py-3 font-semibold text-[#120f05] transition hover:brightness-110 disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Notify Me at Launch"}
      </button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </form>
  );
}

export default function KickstarterPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--ev-bg)]">
        {/* Hero */}
        <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.2) 0%, rgba(8,8,16,0.98) 65%), #080810",
            }}
          />
          <div className="relative z-10 mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
            <h1 className="font-cinzel text-4xl font-semibold text-[var(--ev-gold)] sm:text-5xl lg:text-6xl">
              Back The Legend. Shape The World.
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base text-white/70 sm:text-lg">
              Evetero&apos;s Kickstarter is coming. Be first to know — and first to back.
            </p>
            <div className="mt-8">
              <a
                href="#notify"
                className="inline-block rounded-full bg-[var(--ev-gold)] px-8 py-3 font-semibold text-[#120f05] transition hover:brightness-110"
              >
                Notify Me at Launch
              </a>
            </div>
          </div>
        </section>

        {/* Why Kickstarter */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-cinzel text-center text-3xl font-semibold text-[var(--ev-gold)] mb-10">
            Why Kickstarter?
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {whyColumns.map((col) => (
              <div
                key={col.heading}
                className="rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="font-cinzel text-lg font-semibold text-[var(--ev-gold)] mb-3">{col.heading}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{col.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reward tiers */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 pb-16">
          <h2 className="font-cinzel text-center text-3xl font-semibold text-[var(--ev-gold)] mb-10">
            Reward Tiers Preview
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.label}
                className="flex flex-col rounded-xl border-0 bg-white/5 overflow-hidden"
                style={{ borderTop: "3px solid var(--ev-gold)" }}
              >
                <div className="p-5 flex-1">
                  <p className="font-cinzel text-2xl font-semibold text-[var(--ev-gold)]">{tier.amount}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{tier.label}</p>
                  <ul className="mt-4 space-y-1.5">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-xs text-white/65">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--ev-gold)]" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Email form */}
        <section id="notify" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <h2 className="text-center font-cinzel text-3xl text-white sm:text-4xl mb-8">
              Get notified the moment we go live.
            </h2>
            <EmailForm />
            <p className="mt-6 text-center text-xs text-white/40">
              Kickstarter campaign launches at Vertical Slice milestone. No spam. Just one email when we go live.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
