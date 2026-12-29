import type { Metadata } from "next";
import localFont from "next/font/local";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";
import { siteConfig } from "@/data/site";

const clashFont = localFont({
  src: [
    { path: "../../public/fonts/Clash_Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/Clash_Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HackMol 8.0 | Build. Raid. Conquer. | NIT Jalandhar",
  description:
    "HackMol 8.0 is the flagship 30-hour offline annual hackathon of NIT Jalandhar organised by GDGC NIT Jalandhar. Assemble your clan, battle across 3 tracks, and compete for ₹1,10,000+ in prizes.",
  keywords: [
    "HackMol 8.0",
    "HackMol",
    "NIT Jalandhar hackathon",
    "GDGC NITJ",
    "Clash of Clans hackathon",
    "30-hour hackathon",
    "student hackathon India",
    "Utkansh NITJ",
  ],
  authors: [{ name: "Google Developer Groups on Campus - NIT Jalandhar" }],
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: "HackMol 8.0: Build. Raid. Conquer.",
    description:
      "NIT Jalandhar's flagship 30-hour offline hackathon. Registrations opening soon.",
    url: siteConfig.url,
    siteName: "HackMol 8.0",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HackMol 8.0 | Build. Raid. Conquer. | NIT Jalandhar",
    description:
      "Assemble your clan for NIT Jalandhar's 30-hour flagship hackathon. Registrations opening soon!",
    creator: "@GDSCNitj",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "HackMol 8.0: Build. Raid. Conquer.",
    description: siteConfig.subtitle,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: siteConfig.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.venue.address,
        addressLocality: siteConfig.venue.city,
        addressRegion: siteConfig.venue.state,
        postalCode: siteConfig.venue.postalCode,
        addressCountry: siteConfig.venue.country,
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Google Developer Groups on Campus - NIT Jalandhar",
      url: siteConfig.url,
    },
  };

  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#1D6EE8" />
        <link rel="preload" as="image" href="/assets/fankit/hero-bg.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${clashFont.variable} ${plusJakarta.variable} ${outfit.variable} antialiased flex flex-col min-h-screen bg-[#FAF7F0] text-[#1C1917]`}
      >
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
