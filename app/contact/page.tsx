import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous Atelier Croix-Daurade Toulouse",
  description:
    "Prenez rendez-vous avec Madame Merlin à Toulouse (Croix-Daurade). Réservations coiffure et maquillage via Instagram, demandes de devis tournages et clips par email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Rendez-vous | Madame Merlin Toulouse",
    description:
      "Réservez votre séance à l'atelier de Croix-Daurade ou contactez Madame Merlin pour vos projets audiovisuels et artistiques.",
    url: "/contact",
  },
};

export default function Contact() {
  return <ContactContent />;
}
