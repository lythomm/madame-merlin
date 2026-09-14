import type { Metadata } from "next";
import TarifsContent from "./TarifsContent";

export const metadata: Metadata = {
  title: "Prestations & Tarifs Coiffure et Maquillage à Toulouse",
  description:
    "Grille tarifaire de Madame Merlin à Toulouse (Croix-Daurade). Tarifs non genrés : coupes de cheveux, maquillage artistique, effets spéciaux (SFX) et cours d'auto-maquillage à Flourens.",
  alternates: {
    canonical: "/tarifs",
  },
  openGraph: {
    title: "Prestations & Tarifs Coiffure et Maquillage | Madame Merlin Toulouse",
    description:
      "Tarifs non genrés pour coupes de cheveux, maquillage événementiel, SFX cinéma et cours particuliers de maquillage à Toulouse.",
    url: "/tarifs",
  },
};

export default function Tarifs() {
  return <TarifsContent />;
}

