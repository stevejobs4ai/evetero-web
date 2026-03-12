import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const factsheet = [
  ["Developer", "Independent / Reece Boyd"],
  ["Genre", "Fantasy Strategy RPG / Idle MMO"],
  ["Platform", "Mobile (iOS & Android), planned"],
  ["Status", "In Development"],
  ["Release", "TBA"],
  ["Website", "evetero-web.vercel.app"],
  ["Press contact", "press@evetero.com"],
];

const features = [
  "Eight playable heroes, each with a unique story and skill tree",
  "OSRS-inspired skill system — mastery feels earned, never bought",
  "The Corruption: a persistent, evolving world threat that reacts to player progress",
  "Zero pay-to-win — cosmetics only, full stop",
  "Idle MMO core loop with real strategic depth",
  "Mobile-first design built for long-term player investment",
];

export default function PressPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--ev-bg)] pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Header */}
          <div>
            <h1 className="font-cinzel text-4xl font-semibold text-[var(--ev-gold)] sm:text-5xl">
              Press &amp; Media
            </h1>
            <p className="mt-3 text-white/65">
              Everything you need to cover Evetero. Questions?{" "}
              <a href="mailto:press@evetero.com" className="text-[var(--ev-gold)] hover:underline">
                press@evetero.com
              </a>
            </p>
          </div>

          {/* Factsheet */}
          <div className="rounded-xl border border-[var(--ev-gold)]/30 bg-white/5 p-6 sm:p-8">
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-5">Factsheet</h2>
            <dl className="grid grid-cols-1 gap-y-3 sm:grid-cols-[auto_1fr] sm:gap-x-8">
              {factsheet.map(([label, value]) => (
                <>
                  <dt key={`dt-${label}`} className="text-sm font-semibold text-white/50 sm:text-right">
                    {label}
                  </dt>
                  <dd key={`dd-${label}`} className="text-sm text-white/85 -mt-0 sm:mt-0">
                    {value.includes("@") ? (
                      <a href={`mailto:${value}`} className="text-[var(--ev-gold)] hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </>
              ))}
            </dl>
          </div>

          {/* Short description */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-3">Short Description</h2>
            <p className="text-white/75 italic">
              &ldquo;Lead eight broken heroes through The Corruption. Fantasy strategy RPG — real story, OSRS-inspired
              skills, zero pay-to-win.&rdquo;
            </p>
          </div>

          {/* Full description */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-3">Full Description</h2>
            <p className="text-white/75 leading-relaxed">
              Evetero is a mobile fantasy strategy RPG and idle MMO built around eight heroes — each with a broken past
              and a reason to fight. The Corruption is spreading, and only your squad stands between it and the end of
              the world. But this isn&apos;t a game about grinding for the sake of numbers. Every skill you level, every
              battle you win, every choice you make feeds into a living world that remembers. Inspired by the depth of
              OSRS and the accessibility of idle games, Evetero is built for players who want real progression, real
              stakes, and a story worth following — without spending their way to the top.
            </p>
          </div>

          {/* Features */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-4">Features</h2>
            <ul className="space-y-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-white/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ev-gold)]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Assets */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-4">Assets</h2>
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="flex aspect-video items-center justify-center rounded-lg bg-white/5 border border-white/10 text-xs text-white/30"
                >
                  Screenshot {n}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-4">
              <div className="flex aspect-video items-center justify-center rounded-lg bg-white/5 border border-white/10 text-xs text-white/30">
                Logo
              </div>
              <div className="flex aspect-video items-center justify-center rounded-lg bg-white/5 border border-white/10 text-xs text-white/30">
                Key Art
              </div>
            </div>
            <p className="text-sm text-white/50">
              Assets available on request —{" "}
              <a href="mailto:press@evetero.com" className="text-[var(--ev-gold)] hover:underline">
                email press@evetero.com
              </a>
            </p>
          </div>

          {/* Videos */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-4">Videos</h2>
            <div className="flex aspect-video items-center justify-center rounded-xl bg-white/5 border border-white/10 text-sm text-white/30">
              Gameplay Trailer — Coming Soon
            </div>
          </div>

          {/* Team */}
          <div>
            <h2 className="font-cinzel text-xl font-semibold text-[var(--ev-gold)] mb-4">Team</h2>
            <ul className="space-y-1 text-white/75">
              <li>Reece Boyd — Developer &amp; Designer</li>
              <li>Steve — AI Development Partner</li>
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="text-center">
            <a
              href="mailto:press@evetero.com"
              className="inline-block rounded-full bg-[var(--ev-gold)] px-8 py-3 font-semibold text-[#120f05] transition hover:brightness-110"
            >
              Request a Review Key or Asset Pack
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
