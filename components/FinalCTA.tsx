"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const isDisabled = !email.trim() || !consent || !ageConfirmed || isSubmitting;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (isDisabled) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          consent: true,
          ageConfirmed: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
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

  return (
    <section id="final-cta" className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10"
      >
        <h2 className="text-center font-cinzel text-3xl text-white sm:text-4xl">
          They lost everything. You&apos;ll make them legends.
        </h2>

        {success ? (
          <p className="mx-auto mt-8 max-w-2xl text-center text-lg text-white">
            You&apos;re on the list! We&apos;ll be in touch at launch. 🎉
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-2xl space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-full border border-white/20 bg-[#10101a] px-5 py-3 text-white outline-none placeholder:text-white/45 focus:border-[var(--ev-purple)]"
              required
            />

            <label className="flex items-start gap-2 text-sm text-white/80">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#10101a]"
                required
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
                className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#10101a]"
                required
              />
              <span>I confirm I am 13 years of age or older</span>
            </label>

            <button
              type="submit"
              disabled={isDisabled}
              className="w-full rounded-full bg-[var(--ev-gold)] px-6 py-3 font-semibold text-[#120f05] transition hover:brightness-110 disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Get Early Access"}
            </button>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}
          </form>
        )}

        <p className="mt-4 text-center text-sm text-white/65">No spam. Just updates when it matters.</p>
      </motion.div>
    </section>
  );
}
