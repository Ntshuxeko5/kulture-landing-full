
import "./globals.css";
import Header from "../components/header";

export const metadata = {
  metadataBase: new URL("https://kulture.co.za"), // change this later to your real domain
  title: "Kultur — Cars, community, clothing.",
  description:
    "Kultur is an independent South African home for considered car culture, community gatherings, and premium clothing.",
  openGraph: {
    title: "Kultur — Cars, community, clothing.",
    description: "Events, considered builds, and clothing from Kultur South Africa.",
    url: "https://kulture.co.za",
    siteName: "Kultur",
    images: [
      {
        url: "/og-image.jpg", // you can drop a real banner in public/og-image.jpg
        width: 1200,
        height: 630,
        alt: "Kultur — cars, community, clothing",
      },
    ],
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kultur — Cars, community, clothing.",
    description: "Events, considered builds, and clothing from Kultur South Africa.",
    images: ["/og-image.jpg"], // same banner for Twitter
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="flex flex-col min-h-screen bg-black text-white overflow-x-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-grow w-full max-w-full">{children}</main>

        {/* Footer */}
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Kultur. Made for the culture.</span>
          <div className="flex gap-5"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/contact">Contact</a><a href="/admin">Admin</a></div>
        </footer>
      </body>
    </html>
  );
}

