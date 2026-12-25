"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  Disc3,
  ArrowUpRight,
  Tent,
  GraduationCap,
  Star,
  Check,
  Copy,
} from "lucide-react";
import {
  NAV_ITEMS,
  INSTAGRAM_URL,
  CONTACT_EMAIL,
  CURATED_GALLERY,
  FEATURED_PROJECTS,
  CURATED_TESTIMONIALS,
} from "../prototype-data";

function CheckerboardBar() {
  return (
    <div
      className="w-full h-5 border-y-2 border-[#141414] select-none"
      aria-hidden="true"
      style={{
        backgroundImage:
          "conic-gradient(#141414 90deg, #FCF9F2 90deg 180deg, #141414 180deg 270deg, #FCF9F2 270deg)",
        backgroundSize: "20px 20px",
      }}
    />
  );
}

function HandDrawnArrow({ className = "w-14 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 50"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12 C 26 2, 50 8, 68 34" />
      <path d="M54 33 L 70 36 L 67 20" />
    </svg>
  );
}

function DoodleSparkle({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 2 L16 30 M2 16 L30 16 M6 6 L26 26 M26 6 L6 26" />
    </svg>
  );
}

type GalleryFilter = "all" | "coupes" | "cirque" | "stand" | "scene";

const FILTER_TABS: { id: GalleryFilter; label: string; color: string }[] = [
  { id: "all", label: "Tout le mur", color: "bg-[#FFE45E]" },
  { id: "coupes", label: "Coupes Punk & Alt", color: "bg-[#FFB5D8]" },
  { id: "stand", label: "Le Stand Cirque", color: "bg-[#FF7A3D]" },
  { id: "cirque", label: "Cabaret & Freaks", color: "bg-[#A3F7CE]" },
  { id: "scene", label: "Pop & Scène", color: "bg-[#C7CEFF]" },
];

export default function VariantB() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [copied, setCopied] = useState(false);

  const displayFont = "font-[family-name:var(--font-caprasimo)]";
  const markerFont = "font-[family-name:var(--font-gloria)]";
  const bodyFont = "font-[family-name:var(--font-space)]";

  const filteredPhotos =
    filter === "all"
      ? CURATED_GALLERY
      : CURATED_GALLERY.filter((item) => item.category === filter);

  const copyMail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      data-prototype-variant="B"
      className={`min-h-screen w-full bg-[#FCF9F2] text-[#141414] ${bodyFont} selection:bg-[#FFE45E] selection:text-[#141414] overflow-x-hidden`}
      style={{
        backgroundImage: "radial-gradient(#14141422 1.2px, transparent 1.2px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Top Punk Checkerboard Trim */}
      <CheckerboardBar />

      {/* Floating Sticker Navbar */}
      <div className="sticky top-3 z-40 px-4 sm:px-8 pt-3">
        <header className="max-w-7xl mx-auto bg-[#FCF9F2] border-[3px] border-[#141414] rounded-full px-4 sm:px-7 py-2.5 shadow-[5px_5px_0_#141414] flex items-center justify-between gap-4">
          <Link
            href="/?variant=B"
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Image
              src="/logo.png"
              alt="Sticker Madame Merlin"
              width={52}
              height={52}
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain group-hover:-rotate-12 transition-transform"
              priority
            />
            <span className={`${displayFont} text-lg sm:text-xl tracking-tight`}>
              Madame Merlin
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-1.5 rounded-full text-sm font-bold hover:bg-[#FFE45E] border-2 border-transparent hover:border-[#141414] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#FF6B2C] text-[#141414] border-2 border-[#141414] font-extrabold text-xs sm:text-sm uppercase shadow-[3px_3px_0_#141414] hover:bg-[#FFE45E] transition-colors cursor-pointer"
          >
            <span>DM moi !</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </header>
      </div>

      {/* HERO — COLLAGE SCRAPBOOK ASYMÉTRIQUE & PILE DE POLAROIDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left 7 Columns: Punk Zine Headline & Pin Badges */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span
                className={`${markerFont} text-xl sm:text-2xl text-[#D92B2B] -rotate-2 inline-block`}
              >
                Salut, moi c&apos;est...
              </span>
              <HandDrawnArrow className="w-12 h-8 text-[#141414] translate-y-2" />
            </div>

            {/* Stacked Tilted Dymo / Zine Title Blocks */}
            <div className="space-y-2 sm:space-y-3">
              <h1 className={`${displayFont} text-5xl sm:text-7xl xl:text-[5.6rem] leading-none`}>
                <span className="inline-block bg-[#FF6B2C] text-[#141414] px-5 py-2 border-[3px] border-[#141414] rounded-2xl shadow-[6px_6px_0_#141414] -rotate-1">
                  MADAME
                </span>
                <br />
                <span className="inline-block bg-[#FFE45E] text-[#141414] px-5 py-2 border-[3px] border-[#141414] rounded-2xl shadow-[6px_6px_0_#141414] rotate-1 mt-2 sm:ml-8">
                  MERLIN !
                </span>
              </h1>
            </div>

            {/* Pin's Badges Row */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#FFB5D8] border-2 border-[#141414] text-xs sm:text-sm font-extrabold uppercase shadow-[2px_2px_0_#141414] -rotate-1">
                Coupes Punk & Alt
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#A3F7CE] border-2 border-[#141414] text-xs sm:text-sm font-extrabold uppercase shadow-[2px_2px_0_#141414] rotate-1">
                Stand Cirque Nomade
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#FCF9F2] border-2 border-[#141414] text-xs sm:text-sm font-extrabold uppercase shadow-[2px_2px_0_#141414] -rotate-1">
                Maquillage & SFX
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#C7CEFF] border-2 border-[#141414] text-xs sm:text-sm font-extrabold uppercase shadow-[2px_2px_0_#141414]">
                Tarifs Non-Genrés
              </span>
            </div>

            <p className="text-base sm:text-xl text-[#222222] font-medium leading-relaxed max-w-2xl bg-[#FCF9F2]/90 p-4 rounded-2xl border-2 border-[#141414]">
              Coiffeuse alternative et maquilleuse artistique à{" "}
              <strong className="bg-[#FFE45E] px-1.5">Toulouse (Croix-Daurade)</strong>. On coupe,
              on colore, on déconstruit les styles à l&apos;atelier (35 €) ou directement en plein
              air sur mon <strong>stand de cirque</strong> (25 € sans RDV) !
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#141414] text-[#FFE45E] border-[3px] border-[#141414] font-extrabold text-sm uppercase tracking-wider shadow-[5px_5px_0_#FF6B2C] hover:bg-[#FF6B2C] hover:text-[#141414] hover:shadow-[5px_5px_0_#141414] transition-colors cursor-pointer"
              >
                <Scissors className="w-4 h-4" />
                Bloquer ma coupe / mon créneau
              </a>
              <Link
                href="/tarifs"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-[#FFB5D8] text-[#141414] border-[3px] border-[#141414] font-extrabold text-sm uppercase tracking-wider shadow-[5px_5px_0_#141414] hover:bg-[#FFE45E] transition-colors cursor-pointer"
              >
                Grille des tarifs
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 5 Columns: Overlapping Taped Polaroids Collage */}
          <div className="lg:col-span-5 relative min-h-[450px] sm:min-h-[520px] flex items-center justify-center">
            {/* Background Sunburst Punk Circle */}
            <div
              className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FFB5D8] border-[3px] border-[#141414] absolute"
              aria-hidden="true"
            />

            {/* Top-Left Mini Polaroid: Circus Tartan Punk */}
            <div className="absolute -top-2 left-0 sm:left-2 w-40 sm:w-48 bg-white p-2.5 pb-7 border-[3px] border-[#141414] shadow-[5px_5px_0_#141414] -rotate-6 z-10">
              <div className="w-16 h-4 bg-[#FFE45E]/85 border border-[#141414]/40 absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-3" />
              <div className="relative aspect-[3/4] overflow-hidden border border-[#141414]">
                <Image
                  src="/images/galerie/88.jpg"
                  alt="Look punk tartan et cabaret cirque Madame Merlin"
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </div>
              <p className={`${markerFont} text-[11px] text-center mt-2 text-[#141414]`}>
                Cabaret Punk !
              </p>
            </div>

            {/* Center Main Polaroid: Triple Clone Polka Dot Smile */}
            <div className="relative w-64 sm:w-72 bg-white p-3 pb-10 border-[3px] border-[#141414] shadow-[8px_8px_0_#141414] rotate-2 z-20">
              <div className="w-24 h-5 bg-[#FF6B2C]/80 border border-[#141414]/40 absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
              <div className="relative aspect-[3/4] overflow-hidden border-2 border-[#141414]">
                <Image
                  src="/images/about/about-2.jpg"
                  alt="Madame Merlin triple portrait joyeux en robe à gros pois"
                  fill
                  className="object-cover"
                  sizes="300px"
                  priority
                />
              </div>
              <p className={`${markerFont} text-sm text-center mt-3 text-[#141414]`}>
                Zéro case, 100 % toi &lt;3
              </p>
            </div>

            {/* Bottom-Right Mini Polaroid: Circus Stand */}
            <div className="absolute -bottom-4 right-0 sm:right-2 w-44 sm:w-52 bg-white p-2.5 pb-7 border-[3px] border-[#141414] shadow-[5px_5px_0_#141414] rotate-6 z-30">
              <div className="w-16 h-4 bg-[#A3F7CE]/90 border border-[#141414]/40 absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-3" />
              <div className="relative aspect-[4/3] overflow-hidden border border-[#141414]">
                <Image
                  src="/images/about/about-work-11.jpg"
                  alt="Madame Merlin en manteau à pois verts sur son stand cirque"
                  fill
                  className="object-cover"
                  sizes="220px"
                />
              </div>
              <p className={`${markerFont} text-[11px] text-center mt-2 text-[#D92B2B]`}>
                Mon stand nomade !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID POP-ART — PAS DE GRILLE UNIFORME, 4 BLOCS ASYMÉTRIQUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className={`${markerFont} text-xl text-[#FF6B2C] block`}>
              Pas de cases, que du fun
            </span>
            <h2 className={`${displayFont} text-4xl sm:text-6xl text-[#141414]`}>
              Qu&apos;est-ce qu&apos;on fait ?
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFE45E] border-2 border-[#141414] font-bold text-xs uppercase">
            <DoodleSparkle className="w-4 h-4" />
            Troc & Échange de prestations possibles !
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bento 1 (7 cols): Coupes Punk & Atelier */}
          <div className="lg:col-span-7 bg-[#FFB5D8] border-[3px] border-[#141414] rounded-3xl p-6 sm:p-8 shadow-[7px_7px_0_#141414] flex flex-col sm:flex-row gap-6 items-center justify-between">
            <div className="space-y-4 flex-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] text-[#FFB5D8] text-xs font-extrabold uppercase">
                <Scissors className="w-3.5 h-3.5" />
                Atelier Croix-Daurade (Sur RDV)
              </span>
              <h3 className={`${displayFont} text-3xl sm:text-4xl text-[#141414] leading-tight`}>
                Coupes Punk, Mullets & Couleurs
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#1F1F1F] leading-relaxed">
                45 minutes en tête-à-tête dans un espace doux et safe. Coupe courte, mulet, shag,
                rasage graphique, couleurs ou barbe au coupe-choux : tarifs 100 % non-genrés.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#141414] font-black text-sm">
                  Coupe : 35 €
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#141414] font-black text-sm">
                  Coupe + Soin : 40 €
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#141414] font-black text-sm">
                  Barbe coupe-choux : 12 €
                </span>
              </div>
            </div>

            <div className="relative w-full sm:w-48 aspect-[3/4] shrink-0 bg-white p-2 border-[3px] border-[#141414] rounded-2xl rotate-2 shadow-[4px_4px_0_#141414]">
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src="/images/galerie/102.jpg"
                  alt="Coupe punk damier et étoiles Madame Merlin"
                  fill
                  className="object-cover"
                  sizes="220px"
                />
              </div>
            </div>
          </div>

          {/* Bento 2 (5 cols): Le Stand Cirque */}
          <div className="lg:col-span-5 bg-[#FFE45E] border-[3px] border-[#141414] rounded-3xl p-6 sm:p-8 shadow-[7px_7px_0_#141414] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D92B2B] text-white text-xs font-extrabold uppercase border-2 border-[#141414]">
                  <Tent className="w-3.5 h-3.5" />
                  Sans RDV !
                </span>
                <span className={`${markerFont} text-lg text-[#D92B2B]`}>25 € la coupe !</span>
              </div>
              <h3 className={`${displayFont} text-2xl sm:text-3xl text-[#141414]`}>
                Le Stand Cirque en Festival
              </h3>
              <p className="text-sm font-medium text-[#1F1F1F]">
                Mon landau forain s&apos;installe en concerts, marchés et festivals : coupe express
                sans engagement, paillettes & ambiance ultra-conviviale entre potes !
              </p>
            </div>

            <div className="relative w-full h-44 mt-5 rounded-2xl overflow-hidden border-[3px] border-[#141414]">
              <Image
                src="/images/about/about-work-10.jpg"
                alt="Coupe en plein air sur le stand cirque Madame Merlin"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 420px"
              />
            </div>
          </div>

          {/* Bento 3 (5 cols): Cours de Makeup */}
          <div className="lg:col-span-5 bg-[#A3F7CE] border-[3px] border-[#141414] rounded-3xl p-6 sm:p-8 shadow-[7px_7px_0_#141414] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#141414] text-xs font-extrabold uppercase">
                <GraduationCap className="w-3.5 h-3.5" />
                À Flourens • 1h30 à 2h
              </span>
              <h3 className={`${displayFont} text-2xl sm:text-3xl text-[#141414]`}>
                Cours de Makeup Solo ou Entre Ami·es
              </h3>
              <p className="text-sm font-medium text-[#1F1F1F]">
                Beauté débutant (dès 70 €/pers. à 3) ou Maquillage Artistique niv. 1 & 2 pour
                apprendre à manier couleurs, liners graphiques et textures !
              </p>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-[#141414] flex items-center justify-between">
              <span className="font-black text-lg">70 € → 100 € / pers.</span>
              <Link
                href="/tarifs"
                className="px-4 py-2 rounded-xl bg-[#141414] text-white text-xs font-extrabold uppercase hover:bg-[#FF6B2C] hover:text-[#141414] transition-colors cursor-pointer"
              >
                Détails
              </Link>
            </div>
          </div>

          {/* Bento 4 (7 cols): Cabaret, Drag, Clips & SFX */}
          <div className="lg:col-span-7 bg-[#FF7A3D] border-[3px] border-[#141414] rounded-3xl p-6 sm:p-8 shadow-[7px_7px_0_#141414] flex flex-col sm:flex-row gap-6 items-center">
            <div className="grid grid-cols-2 gap-3 w-full sm:w-56 shrink-0">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#141414] bg-white">
                <Image
                  src="/images/galerie/94.jpg"
                  alt="Maquillage drag king cabaret à pois Madame Merlin"
                  fill
                  className="object-cover"
                  sizes="150px"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#141414] bg-white mt-4">
                <Image
                  src="/images/galerie/30.jpg"
                  alt="Maquillage mime cirque turquoise Madame Merlin"
                  fill
                  className="object-cover"
                  sizes="150px"
                />
              </div>
            </div>

            <div className="space-y-3 flex-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE45E] border-2 border-[#141414] text-xs font-extrabold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Scène, Shootings & Cinéma
              </span>
              <h3 className={`${displayFont} text-3xl text-[#141414] leading-tight`}>
                Maquillage Cabaret, Drag & Effets Spéciaux
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#141414] leading-relaxed">
                Latex, prothèses, poilage, perruques folles, clown, bellypainting ou clips
                musicaux : plus le projet est décalé, plus j&apos;adore !
              </p>
              <div className="pt-1">
                <span className="inline-block px-3.5 py-1.5 rounded-xl bg-[#FCF9F2] border-2 border-[#141414] font-black text-sm">
                  Artistique & SFX : 90 € – 150 € (ou devis pro)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MUR DE POLAROIDS INTERACTIF FILTRABLE PAR HUMEUR */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 border-y-[3px] border-[#141414] bg-[#FFF4D9]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className={`${markerFont} text-xl text-[#D92B2B] block`}>
                Clique sur un sticker pour filtrer !
              </span>
              <h2 className={`${displayFont} text-4xl sm:text-6xl text-[#141414]`}>
                Le Mur de Polaroids
              </h2>
            </div>

            {/* Sticker Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 rounded-full border-2 border-[#141414] text-xs sm:text-sm font-extrabold uppercase transition-all cursor-pointer ${
                      active
                        ? `${tab.color} shadow-[3px_3px_0_#141414] -translate-y-0.5`
                        : "bg-white hover:bg-[#FCF9F2]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {filteredPhotos.slice(0, 8).map((item, idx) => {
              const tilt =
                idx % 4 === 0
                  ? "sm:-rotate-1"
                  : idx % 4 === 1
                  ? "sm:rotate-1"
                  : idx % 4 === 2
                  ? "sm:-rotate-2"
                  : "sm:rotate-2";
              return (
                <div
                  key={item.id}
                  className={`relative bg-white p-3 pb-6 border-[3px] border-[#141414] shadow-[6px_6px_0_#141414] ${tilt} hover:rotate-0 transition-transform`}
                >
                  {/* Tape strip */}
                  <div
                    className="w-16 h-4 bg-[#FFB5D8]/80 border border-[#141414]/30 absolute -top-2.5 left-1/2 -translate-x-1/2"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/5] overflow-hidden border-2 border-[#141414]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFE45E] border border-[#141414]">
                      {item.tag}
                    </span>
                    <p className={`${markerFont} text-sm text-[#141414] mt-1.5 leading-snug`}>
                      {item.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#141414] text-white border-[3px] border-[#141414] font-extrabold text-sm uppercase tracking-wider shadow-[5px_5px_0_#FF6B2C] hover:bg-[#FF6B2C] hover:text-[#141414] transition-colors cursor-pointer"
            >
              Voir les 107 photos du book
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TRACKLIST VINYLE / CLIPS & TOURNAGES */}
      <section className="max-w-6xl mx-auto py-20 px-4 sm:px-8">
        <div className="bg-white border-[3px] border-[#141414] rounded-3xl p-6 sm:p-10 shadow-[8px_8px_0_#141414]">
          <div className="flex items-center gap-3 mb-8 flex-wrap">
            <Disc3 className="w-8 h-8 text-[#FF6B2C]" />
            <h2 className={`${displayFont} text-3xl sm:text-4xl text-[#141414]`}>
              Face A — Clips, Concerts & Tournages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURED_PROJECTS.map((proj, index) => (
              <a
                key={proj.title}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-2xl border-2 border-[#141414] bg-[#FCF9F2] hover:bg-[#FFE45E] transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#141414] text-[#FFE45E] font-black text-xs flex items-center justify-center shrink-0">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-extrabold text-sm sm:text-base text-[#141414] truncate">
                      {proj.title}
                    </div>
                    <div className="text-xs text-[#4A4A4A] font-semibold truncate">
                      {proj.client} • {proj.role}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POST-ITS TÉMOIGNAGES */}
      <section className="max-w-7xl mx-auto pb-20 px-4 sm:px-8">
        <h2 className={`${displayFont} text-3xl sm:text-5xl text-center mb-10`}>
          Mots doux scotchés au miroir
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CURATED_TESTIMONIALS.slice(0, 3).map((t, i) => {
            const bg =
              i === 0 ? "bg-[#FFE45E]" : i === 1 ? "bg-[#FFB5D8]" : "bg-[#A3F7CE]";
            return (
              <div
                key={t.author}
                className={`${bg} border-[3px] border-[#141414] rounded-2xl p-6 shadow-[6px_6px_0_#141414] flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center gap-1 mb-3 text-[#141414]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="font-bold text-base leading-relaxed text-[#141414]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t-2 border-[#141414]/25 flex items-center justify-between">
                  <span className={`${markerFont} text-base`}>{t.author}</span>
                  <span className="text-xs font-extrabold uppercase">{t.vibe}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER PUNK CHECKERBOARD */}
      <CheckerboardBar />
      <footer className="bg-[#FF6B2C] text-[#141414] pt-16 pb-28 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto bg-[#FCF9F2] border-[3px] border-[#141414] rounded-3xl p-8 sm:p-12 shadow-[10px_10px_0_#141414] text-center space-y-6">
          <span className={`${markerFont} text-2xl text-[#D92B2B] block`}>
            Envie d&apos;une nouvelle tête ou d&apos;un projet fou ?
          </span>
          <h2 className={`${displayFont} text-4xl sm:text-6xl leading-none`}>
            Glisse dans mes DM !
          </h2>
          <p className="text-base sm:text-lg font-medium max-w-xl mx-auto text-[#2B2B2B]">
            Particuliers : rendez-vous sur Instagram (@madame.merlin). Productions, festivals &
            tournages : copie mon adresse mail juste en dessous !
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#FFE45E] border-[3px] border-[#141414] font-extrabold text-sm uppercase shadow-[4px_4px_0_#141414] hover:bg-[#FFB5D8] transition-colors cursor-pointer"
            >
              Ouvrir Instagram
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={copyMail}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white border-[3px] border-[#141414] font-extrabold text-sm uppercase shadow-[4px_4px_0_#141414] hover:bg-[#A3F7CE] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Email copié !" : CONTACT_EMAIL}
            </button>
          </div>

          <div className="pt-6 border-t-2 border-[#141414]/15 flex flex-wrap justify-center gap-6 text-xs font-extrabold uppercase">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
