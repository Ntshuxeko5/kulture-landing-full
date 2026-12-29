export const metadata = {
  title: "Kultur Terms & Conditions",
  description: "Read the terms and conditions for Kultur events and shop.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-6 text-center">Terms & Conditions</h1>
        <p className="text-gray-300 leading-relaxed mb-6">
          By using the Kultur website, purchasing tickets, or ordering products,
          you agree to the following terms and conditions:
        </p>
        <ul className="list-disc list-inside space-y-3 text-gray-400">
          <li>All ticket sales are final unless the event is canceled by Kultur.</li>
          <li>Merchandise will be shipped once the official shop launches.</li>
          <li>Kultur is not liable for lost or stolen items during events.</li>
          <li>By subscribing, you agree to receive updates by email (you can unsubscribe anytime).</li>
        </ul>
        <p className="mt-8 text-sm text-gray-500 text-center">
          For full details, contact us via the <a href="/contact" className="underline">contact page</a>.
        </p>
      </div>
    </main>
  );
}
4