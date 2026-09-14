import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sparkles, GraduationCap, Info, MapPin, Calendar, Clock, HeartHandshake, ArrowRight } from "lucide-react";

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

const PRESTATIONS_TARIFS = [
  {
    title: "Coupe à l'atelier",
    price: "35 €",
    description: "Coupe et séchage / coiffant.",
  },
  {
    title: "Coupe en événement",
    price: "25 €",
    description: "Coupe et coiffant.",
  },
  {
    title: "Coiffure Simple",
    price: "50 €",
    description: "Sans accessoires — Boucles, tresses, coiffage sur cheveux secs",
  },
  {
    title: "Coiffure Élaborée",
    price: "70 € - 90 €",
    description: "Avec accessoires — Chignons, structure, création de volume",
  },
  {
    title: "Maquillage Beauté",
    price: "70 €",
    description: "Teint, yeux, lèvres — style naturel",
  },
  {
    title: "Maquillage Artistique",
    price: "90 € - 120 €",
    description: "Formes graphiques, paillettes, éléments créatifs, bellypainting",
  },
  {
    title: "Effets Spéciaux (SFX)",
    price: "100 € - 150 €",
    description: "Latex, faux sang, textures — selon demande",
  },
  {
    title: "Formule Complète (Maquillage + Coiffure)",
    price: "110 € - 150 €",
    description: "Selon complexité, durée et style",
  },
  {
    title: "Conseil & Stylisme",
    price: "30 €",
    description: "Moodboard ou sélection tenues/accessoires à l'avance",
  },
];

const COURS_MAQUILLAGE = [
  {
    title: "Maquillage Beauté Débutant",
    duration: "1h30 à 2h",
    rates: [
      { pax: "1 personne", price: "90 €" },
      { pax: "2 personnes", price: "80 € / pers." },
      { pax: "3 personnes", price: "70 € / pers." },
    ],
  },
  {
    title: "Maquillage Artistique (Niv. 1 & Niv. 2)",
    duration: "1h30 à 2h",
    rates: [
      { pax: "1 personne", price: "100 €" },
      { pax: "2 personnes", price: "90 € / pers." },
      { pax: "3 personnes", price: "80 € / pers." },
    ],
  },
];

const INFOS_PRATIQUES = [
  { icon: Calendar, title: "Prise de RDV", text: "Uniquement par Instagram (@madame.merlin) ou par SMS." },
  { icon: MapPin, title: "Localisation", text: "À l'atelier (Croix-Daurade, Toulouse), au domicile à Flourens (cours de maquillage) ou en événements." },
  { icon: Clock, title: "Durée Atelier", text: "Environ 45 min par personne pour une prestation sur mesure." },
  { icon: Sparkles, title: "Acompte", text: "Frais de réservation de 10 € pour bloquer votre créneau." },
  { icon: HeartHandshake, title: "Échange & Troc", text: "Échange de prestations possible. Troc & Air sous contrat." },
  { icon: Info, title: "Événements", text: "Mis à jour chaque début de mois en publication Instagram épinglée." },
];

export default function Tarifs() {
  return (
    <div className="relative min-h-screen w-full text-[#f0e4d1] flex flex-col justify-between selection:bg-[#fa9764] selection:text-black">
      <Navbar />

      <main className="flex-1 px-6 sm:px-12 py-16 sm:py-24 z-10 max-w-7xl mx-auto w-full space-y-24">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <span className="font-serif italic text-base sm:text-lg tracking-widest text-[#f0e4d1] mb-3 lowercase">
            grille tarifaire
          </span>
          <h1 className="text-5xl sm:text-7xl font-normal uppercase tracking-wider text-[#fa9764] mb-6">
            Prestations & Tarifs
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#f0e4d1]/80 font-sans leading-relaxed">
            Tarifs non genrés et accessibles. Prestations sur mesure à l’atelier (Croix-Daurade) ou lors d’événements.
          </p>
        </div>

        {/* Section 1: Maquillage, Coiffure & Shooting */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 border-b border-[#f0e4d1]/15 pb-4">
            <Sparkles className="text-[#fa9764] w-7 h-7 sm:w-8 sm:h-8" />
            <h2 className="font-serif text-3xl sm:text-4xl text-[#fa9764] uppercase tracking-wider">
              Maquillage, Coiffure & Shooting
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PRESTATIONS_TARIFS.map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-sm border border-[#f0e4d1]/15 bg-[#090909] flex flex-col justify-between hover:border-primary/50 transition-all duration-300"
              >
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#f0e4d1] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#f0e4d1]/80 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-[#f0e4d1]/10 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-widest text-primary/70 font-mono">
                    PRESTATION
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-primary font-normal">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Cours de Maquillage */}
        <section className="space-y-8">
          <div className="border-b border-[#f0e4d1]/15 pb-4 space-y-2">
            <div className="flex items-center gap-3">
              <GraduationCap className="text-[#fa9764] w-7 h-7 sm:w-8 sm:h-8" />
              <h2 className="font-serif text-3xl sm:text-4xl text-[#fa9764] uppercase tracking-wider">
                Cours de Maquillage
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#f0e4d1]/80 font-sans">
              Les cours de maquillage se déroulent au domicile de Madame Merlin à Flourens.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {COURS_MAQUILLAGE.map((cour, index) => (
              <div
                key={index}
                className="p-10 rounded-sm border border-[#f0e4d1]/15 bg-[#0d0d0d] flex flex-col justify-between space-y-8 hover:border-[#fa9764]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs sm:text-sm uppercase tracking-widest text-[#fa9764] font-medium px-3 py-1 rounded bg-[#fa9764]/10 border border-[#fa9764]/20">
                      Durée {cour.duration}
                    </span>
                    <span className="text-xs sm:text-sm uppercase tracking-wider text-[#f0e4d1]/70 px-3 py-1 rounded border border-[#f0e4d1]/15">
                      Flourens (au domicile)
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#f0e4d1] mt-4">{cour.title}</h3>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#f0e4d1]/15">
                  {cour.rates.map((rate, i) => (
                    <div key={i} className="flex justify-between items-center text-base sm:text-lg font-sans">
                      <span className="text-[#f0e4d1]/90">{rate.pax}</span>
                      <span className="font-semibold text-xl sm:text-2xl text-[#fa9764]">{rate.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Infos Pratiques */}
        <section className="space-y-8 pt-4">
          <div className="flex items-center gap-3 border-b border-[#f0e4d1]/15 pb-4">
            <Info className="text-[#fa9764] w-7 h-7 sm:w-8 sm:h-8" />
            <h2 className="font-serif text-3xl sm:text-4xl text-[#fa9764] uppercase tracking-wider">
              Infos Pratiques
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {INFOS_PRATIQUES.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="p-8 rounded-sm border border-[#f0e4d1]/15 bg-[#0d0d0d] flex flex-col gap-4"
                >
                  <Icon className="w-7 h-7 text-[#fa9764]" />
                  <h3 className="font-serif text-xl sm:text-2xl text-[#f0e4d1]">{info.title}</h3>
                  <p className="text-sm sm:text-base text-[#f0e4d1]/80 font-sans leading-relaxed">
                    {info.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 5: CTA Prise de RDV */}
        <section className="p-10 sm:p-14 rounded-sm border border-primary/40 bg-gradient-to-b from-[#100c09] via-[#090909] to-black text-center max-w-4xl mx-auto space-y-6 shadow-[0_0_35px_rgba(250,151,100,0.08)]">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f0e4d1] uppercase tracking-wide">
            Prêt(e) à réserver votre créneau ?
          </h2>
          <p className="text-base sm:text-lg text-[#f0e4d1]/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Que vous soyez un particulier pour une prestation à l’atelier ou un professionnel pour une production, échangeons sur votre projet.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all duration-200 shadow-[0_0_20px_rgba(250,151,100,0.25)]"
            >
              Prendre rendez-vous
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
