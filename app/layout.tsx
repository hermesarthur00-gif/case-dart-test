import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import "./globals.css";
import Providers from "@/components/Providers";
import Island from "@/components/Island";
import IslandMenu from "@/components/IslandMenu";
import Footer from "@/components/Footer";
import { SITE_URL, type Locale } from "@/lib/data";

const rugis = localFont({
  src: "./fonts/rugis.woff2",
  variable: "--font-rugis",
  display: "swap",
  weight: "400",
});

const description =
  "Case d'art, maison d'art à Paris : peintures, sculptures, photographies, textiles et céramiques. Des pièces uniques, à l'authenticité garantie, à acquérir sur demande et livrées dans 40 pays.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Case d'art — Maison d'art, pièces uniques", template: "%s — Case d'art" },
  description,
  applicationName: "Case d'art",
  keywords: ["galerie d'art", "maison d'art", "œuvres d'art", "pièces uniques", "acheter une œuvre", "peinture", "sculpture", "photographie d'art", "art textile", "céramique", "estampe", "Paris"],
  authors: [{ name: "Case d'art" }],
  creator: "Case d'art",
  publisher: "Case d'art",
  category: "art",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "Case d'art",
    title: "Case d'art — Des œuvres uniques qui se racontent",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Case d'art — Des œuvres uniques qui se racontent",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0E" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ArtGallery",
  name: "Case d'art",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image`,
  description,
  email: "bonjour@casedart.com",
  telephone: "+33 1 42 00 00 00",
  address: { "@type": "PostalAddress", streetAddress: "12 rue des Ateliers", postalCode: "75003", addressLocality: "Paris", addressCountry: "FR" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "19:00" },
  ],
  priceRange: "€€€",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const locale: Locale = store.get("locale")?.value === "en" ? "en" : "fr";
  return (
    <html lang={locale} className={rugis.variable}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen bg-paper text-ink">
        <Providers locale={locale}>
          <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
            {locale === "fr" ? "Aller au contenu" : "Skip to content"}
          </a>
          <Island />
          <IslandMenu />
          <main id="contenu">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
