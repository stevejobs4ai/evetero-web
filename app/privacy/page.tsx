export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#080810]">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-cinzel text-4xl text-white mb-8">Privacy Policy</h1>

        <div className="space-y-6 text-white/80 leading-relaxed">
          <p>
            <strong className="text-white">Who we are:</strong> Evetero is an indie fantasy strategy game.
            For privacy questions, contact us at privacy@evetero.com.
          </p>

          <p>
            <strong className="text-white">Data we collect:</strong> We collect your email address when you sign up
            for launch updates. We also use Plausible Analytics for site traffic insights; it is cookieless and does
            not collect personal data.
          </p>

          <p>
            <strong className="text-white">Why we collect it:</strong> Email addresses are used to notify you about
            launch updates. Analytics data helps us understand site traffic and improve the experience.
          </p>

          <p>
            <strong className="text-white">GDPR legal basis:</strong> Consent for email signups; legitimate interest
            for anonymized analytics.
          </p>

          <p>
            <strong className="text-white">Retention:</strong> Email signup data is kept until you unsubscribe.
            Analytics data is anonymized.
          </p>

          <p>
            <strong className="text-white">Third parties:</strong> We use Vercel for hosting and Plausible Analytics
            for traffic analytics.
          </p>

          <p>
            <strong className="text-white">Your rights:</strong> You can request access, correction, or deletion of
            your data at any time by emailing privacy@evetero.com.
          </p>

          <p>
            <strong className="text-white">Data sharing:</strong> We do not sell your data or share it with
            unauthorized parties.
          </p>

          <p>
            <strong className="text-white">Children&apos;s privacy:</strong> Evetero is not directed to children under
            13, and we do not knowingly collect personal data from children under 13.
          </p>

          <p>
            <strong className="text-white">Cookie policy:</strong> We do not use tracking cookies. Plausible
            Analytics is cookieless.
          </p>

          <p className="text-white/60">Last updated: March 2026</p>
        </div>
      </div>
    </main>
  );
}
