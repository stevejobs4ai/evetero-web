import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: "🎮",
    text: "Early peeks at new heroes, skills, and mechanics before they go public",
  },
  {
    icon: "🗳️",
    text: "Vote on design decisions — your feedback shapes the game",
  },
  {
    icon: "🏆",
    text: "Founder recognition — active members get exclusive in-game rewards at launch",
  },
];

export default function JoinPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--ev-bg)]">
        {/* Hero */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
          {/* Purple gradient background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(124,58,237,0.35) 0%, rgba(8,8,16,0.95) 70%), #080810",
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
            <h1 className="font-cinzel text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              The Journey Starts Before Launch.
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base text-white/70 sm:text-lg">
              Join the Evetero community — get dev updates, shape the game, and be first in when the gates open.
            </p>

            {/* Benefits */}
            <ul className="mx-auto mt-10 max-w-md space-y-4 text-left">
              {benefits.map((b) => (
                <li key={b.icon} className="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3">
                  <span className="text-xl leading-none mt-0.5">{b.icon}</span>
                  <span className="text-sm text-white/80 sm:text-base">{b.text}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="#"
                className="inline-block rounded-full bg-[#7c3aed] px-8 py-3 font-semibold text-white transition hover:bg-[#6d28d9] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)]"
              >
                Join the Evetero Discord
              </a>
            </div>

            <p className="mt-4 text-sm text-white/45">Already 1,000+ players waiting</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
