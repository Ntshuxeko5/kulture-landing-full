export const metadata = {
  title: "Privacy Policy — Kultur",
  description: "Read the Privacy Policy for Kultur — Stance. Music. Lifestyle.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start px-6 py-12 bg-black text-white">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl font-extrabold mb-6">Privacy Policy</h1>
        <p className="mb-6 text-gray-300">
          At <strong>Kultur</strong>, your privacy is important to us. This Privacy Policy
          explains how we collect, use, and protect your information in line with
          POPIA (Protection of Personal Information Act) and GDPR (General Data Protection Regulation).
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">1. Information We Collect</h2>
          <p className="text-gray-300">
            We may collect the following personal information when you interact with our website:
          </p>
          <ul className="list-disc ml-6 mt-2 text-gray-400">
            <li>Email address (when subscribing to our newsletter or pre-ordering tickets)</li>
            <li>Name (optional when subscribing)</li>
            <li>Marketing source (via UTM parameters for campaign tracking)</li>
            <li>Technical data such as browser type, IP address, and device information</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">2. How We Use Your Information</h2>
          <p className="text-gray-300">Your data is used for the following purposes:</p>
          <ul className="list-disc ml-6 mt-2 text-gray-400">
            <li>To send you updates about upcoming events, ticket sales, and product drops</li>
            <li>To improve our website and tailor content to your preferences</li>
            <li>To analyze traffic and marketing campaign performance</li>
            <li>To comply with legal and regulatory obligations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">3. Data Protection & Security</h2>
          <p className="text-gray-300">
            We implement strict security measures to ensure your data is protected.
            All personal information is stored securely, and we will never sell or share
            your data with third parties without your explicit consent.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">4. Your Rights</h2>
          <p className="text-gray-300">
            Under POPIA and GDPR, you have the following rights:
          </p>
          <ul className="list-disc ml-6 mt-2 text-gray-400">
            <li>The right to access your personal data</li>
            <li>The right to correct inaccurate or incomplete data</li>
            <li>The right to request deletion of your data</li>
            <li>The right to withdraw consent at any time</li>
            <li>The right to lodge a complaint with a data protection authority</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">5. Cookies & Tracking</h2>
          <p className="text-gray-300">
            We may use cookies and similar technologies to improve your browsing experience.
            You can manage or disable cookies through your browser settings.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-2">6. Policy Updates</h2>
          <p className="text-gray-300">
            We may update this Privacy Policy from time to time. The latest version will always
            be available on this page, with the effective date updated accordingly.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2">7. Contact Us</h2>
          <p className="text-gray-300">
            If you have any questions about this Privacy Policy or how your information is handled,
            you can contact us at:{" "}
            <a href="mailto:privacy@kulture.co.za" className="underline">
              privacy@kulture.co.za
            </a>
          </p>
        </section>

        {/* Back to Home Button */}
        <div className="text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 border-2 border-white rounded-full uppercase font-bold hover:bg-white hover:text-black transition"
          >
            ← Back to Home
          </a>
        </div>
      </div>

      {/* Footer same style */}
      <footer className="mt-16 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Kultur. All rights reserved.
      </footer>
    </main>
  );
}
