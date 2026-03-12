export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#080810]">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-cinzel text-4xl text-white mb-8">Terms of Service</h1>

        <div className="space-y-6 text-white/80 leading-relaxed">
          <p>
            By using this site, you agree not to use Evetero for unlawful purposes or in violation of applicable laws.
          </p>

          <p>
            All content is provided on an "as-is" basis without warranties of any kind.
          </p>

          <p>
            We reserve the right to modify, suspend, or discontinue the site or any part of it at any time.
          </p>

          <p>
            For questions about these terms, contact hello@evetero.com.
          </p>

          <p className="text-white/60">Last updated: March 2026</p>
        </div>
      </div>
    </main>
  );
}
