import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const heroes = [
  {
    name: "Mira",
    type: "Mage",
    initial: "M",
    backstory: "She lost her father to The Corruption. Now she carries his knowledge and her own grief into battle.",
  },
  {
    name: "Kael",
    type: "Warrior",
    initial: "K",
    backstory:
      "His village was the first to fall. He walked away the only survivor, and he hasn't stopped walking since.",
  },
  {
    name: "Ren",
    type: "Ranger",
    initial: "R",
    backstory: "The forest she protected is gone. She tracks The Corruption's spread like a hunter who never misses.",
  },
  {
    name: "Dax",
    type: "Warrior",
    initial: "D",
    backstory: "Former royal guard. The king he swore to protect became something else. He doesn't talk about it.",
  },
  {
    name: "Lyra",
    type: "Mage",
    initial: "L",
    backstory:
      "She was studying The Corruption when it found her first. She knows more than anyone and trusts no one.",
  },
  {
    name: "Torin",
    type: "Ranger",
    initial: "T",
    backstory: "Mountain-born, soft-spoken, devastating with a bow. He joined because someone had to.",
  },
  {
    name: "Sera",
    type: "Mage",
    initial: "S",
    backstory:
      "A healer turned fighter. She ran out of people to save and decided to start stopping the thing doing the killing.",
  },
  {
    name: "Bran",
    type: "Warrior",
    initial: "B",
    backstory: "Old soldier. Too stubborn to retire, too experienced to waste. He's seen worse than this. Probably.",
  },
];

const typePill: Record<string, string> = {
  Warrior: "bg-rose-950/60 text-rose-400 border border-rose-800/50",
  Ranger: "bg-emerald-950/60 text-emerald-400 border border-emerald-800/50",
  Mage: "bg-violet-950/60 text-violet-400 border border-violet-800/50",
};

const typeGradient: Record<string, string> = {
  Warrior: "from-rose-900/30 to-[#080810]",
  Ranger: "from-emerald-900/30 to-[#080810]",
  Mage: "from-violet-900/30 to-[#080810]",
};

export default function HeroesPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[var(--ev-bg)] pt-24 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="font-cinzel text-4xl font-semibold text-[var(--ev-gold)] sm:text-5xl">
              The Heroes of Evetero
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/65 sm:text-lg">
              Eight lives broken by The Corruption. One chance to make them whole.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {heroes.map((hero) => (
              <div
                key={hero.name}
                className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/8"
              >
                {/* Art placeholder */}
                <div
                  className={`relative flex aspect-square items-center justify-center bg-gradient-to-b ${typeGradient[hero.type]}`}
                >
                  <span className="font-cinzel text-5xl font-semibold text-white/20 select-none sm:text-6xl">
                    {hero.initial}
                  </span>
                </div>

                {/* Info */}
                <div className="flex flex-col gap-2 p-3 sm:p-4">
                  <p className="font-cinzel text-sm font-semibold text-[var(--ev-gold)] sm:text-base">
                    {hero.name}
                  </p>
                  <span
                    className={`inline-block self-start rounded-full px-2 py-0.5 text-xs font-medium ${typePill[hero.type]}`}
                  >
                    {hero.type}
                  </span>
                  <p className="text-xs leading-relaxed text-white/60 sm:text-sm">{hero.backstory}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
