export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-cinzel tracking-[0.2em] text-[var(--ev-gold)]">EVETERO</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/80">
          <a href="#" className="hover:text-white">Discord</a>
          <a href="/privacy" className="hover:text-white">Privacy Policy</a>
          <a href="/terms" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Press</a>
        </div>
      </div>
      <p className="pb-8 text-center text-sm text-white/55">© 2026 Evetero. All rights reserved.</p>
    </footer>
  );
}
