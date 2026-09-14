import type { Metadata } from "next";
import AproposContent from "./AproposContent";

export const metadata: Metadata = {
  title: "À Propos de Madame Merlin | Parcours, Arts & SFX à Toulouse",
  description:
    "Découvrez le parcours de Madame Merlin, maquilleuse et coiffeuse professionnelle à Toulouse. Formation à l'Atelier 69 Paris, CAP coiffure, univers du spectacle vivant et cinéma.",
  alternates: {
    canonical: "/apropos",
  },
  openGraph: {
    title: "À Propos de Madame Merlin | Maquilleuse & Coiffeuse Toulouse",
    description:
      "Parcours, savoir-faire et passion pour le spectacle vivant, le cinéma et les métamorphoses artistiques.",
    url: "/apropos",
  },
};

export default function Apropos() {
  return <AproposContent />;
}
