import type { Metadata } from "next";
import { Geist, Geist_Mono, Italianno } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import JsonLd from "./components/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const italianno = Italianno({
  weight: "400",
  variable: "--font-italianno",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://madamemerlin.fr";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Madame Merlin | Maquilleuse & Coiffeuse Artistique à Toulouse",
    template: "%s | Madame Merlin Toulouse",
  },
  description:
    "Maquilleuse professionnelle, coiffeuse diplômée et styliste SFX à Toulouse (Croix-Daurade). Cinéma, clips, shootings, coiffure non-genrée et cours de maquillage à Flourens.",
  keywords: [
    "maquilleuse Toulouse",
    "coiffeuse Toulouse",
    "maquillage SFX Toulouse",
    "coiffure non genrée Toulouse",
    "cours maquillage Flourens",
    "maquilleuse cinéma Occitanie",
    "face painting Toulouse",
    "coiffeuse atelier Croix Daurade",
    "makeup artist Toulouse",
    "maquillage effets spéciaux Toulouse",
  ],
  authors: [{ name: "Madame Merlin", url: "https://www.instagram.com/madame.merlin/" }],
  creator: "Madame Merlin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Madame Merlin",
    title: "Madame Merlin | Maquilleuse & Coiffeuse Artistique à Toulouse",
    description:
      "Maquilleuse professionnelle, coiffeuse diplômée et styliste SFX à Toulouse. Tournages, clips, coiffure atelier et prestations événementielles.",
    images: [
      {
        url: "/images/madame-merlin.jpg",
        width: 1200,
        height: 630,
        alt: "Madame Merlin - Maquilleuse et Coiffeuse à Toulouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Madame Merlin | Maquilleuse & Coiffeuse Artistique à Toulouse",
    description:
      "Maquilleuse professionnelle, coiffeuse diplômée et styliste SFX à Toulouse (Croix-Daurade).",
    images: ["/images/madame-merlin.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${italianno.variable} h-full antialiased`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

