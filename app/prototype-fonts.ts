import {
  Rye,
  Ultra,
  Caprasimo,
  Shrikhand,
  Fraunces,
  Gloria_Hallelujah,
  Caveat,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  DM_Sans,
  Kalnia,
  Bricolage_Grotesque,
  Space_Mono,
} from "next/font/google";

// PROTOTYPE FONTS — Throwaway font bundle for comparing the 3 landing page variants

export const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rye",
});

export const ultra = Ultra({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ultra",
});

export const caprasimo = Caprasimo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caprasimo",
});

export const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shrikhand",
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const gloria = Gloria_Hallelujah({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gloria",
});

export const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
});

export const kalnia = Kalnia({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-kalnia",
});

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-spacemono",
});

export const prototypeFontVariables = [
  rye.variable,
  ultra.variable,
  caprasimo.variable,
  shrikhand.variable,
  fraunces.variable,
  gloria.variable,
  caveat.variable,
  jakarta.variable,
  spaceGrotesk.variable,
  dmSans.variable,
  kalnia.variable,
  bricolage.variable,
  spaceMono.variable,
].join(" ");
