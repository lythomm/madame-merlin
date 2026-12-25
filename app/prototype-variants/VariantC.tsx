"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Scissors,
  Tent,
  Film,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Star,
  HeartHandshake,
  MapPin,
  Clock,
} from "lucide-react";
import {
  NAV_ITEMS,
  INSTAGRAM_URL,
  CONTACT_EMAIL,
  CURATED_GALLERY,
  FEATURED_PROJECTS,
  CURATED_TESTIMONIALS,
} from "../prototype-data";

/** Open diamond 4-point star exactly like the ones drawn on her pink stand banner */
function BannerDiamondStar({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5 C13.4 8.2 15.8 10.6 22.5 12 C15.8 13.4 13.4 15.8 12 22.5 C10.6 15.8 8.2 13.4 1.5 12 C8.2 10.6 10.6 8.2 12 1.5 Z" />
    </svg>
  );
}

/** Crisp SVG Scalloped Wave Divider between pastel color blocks */
function ScallopDivider({
  fillTop,
  fillBottom,
  strokeColor = "#D91B26",
}: {
  fillTop: string;
  fillBottom: string;
  strokeColor?: string;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: fillTop }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-10 block"
      >
        <defs>
          <pattern
            id={`scallop-${fillTop.replace("#", "")}-${fillBottom.replace("#", "")}`}
            x="0"
            y="0"
            width="96"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 44 V28 A48 34 0 0 1 96 28 V44 Z"
              fill={fillBottom}
            />
            <path
              d="M0 28 A48 34 0 0 1 96 28"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3"
            />
          </pattern>
        </defs>
        <rect
          width="1440"
          height="44"
          fill={`url(#scallop-${fillTop.replace("#", "")}-${fillBottom.replace("#", "")})`}
        />
      </svg>
    </div>
  );
}

interface GuichetOption {
  id: "atelier" | "stand" | "scene";
  num: string;
  tabLabel: string;
  tabSub: string;
  icon: typeof Scissors;
  menuTitle: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  accentBg: string;
  prices: { label: string; detail: string; value: string }[];
  perks: { num: string; text: string }[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

const GUICHET_OPTIONS: GuichetOption[] = [
  {
    id: "atelier",
    num: "01",
    tabLabel: "À l'Atelier",
    tabSub: "Croix-Daurade • Sur RDV",
    icon: Scissors,
    menuTitle: "TARIFS ATELIER",
    title: "Une parenthèse douce & punk rien que pour toi",
    tagline: "Coupes courtes, mullets, shags, couleurs ou barbe — 100 % non-genrés",
    image: "/images/about/about-0.png",
    imageAlt: "Madame Merlin en atelier avec son tablier terracotta",
    accentBg: "bg-[#FFD4E4]",
    prices: [
      { label: "Coupe à l'atelier", detail: "Coupe & séchage / coiffant", value: "35 €" },
      { label: "Coupe + Soin", detail: "Shampoing + masque + coupe + coiffage", value: "40 €" },
      { label: "Barbe au coupe-choux", detail: "Traçage & soin traditionnel", value: "12 €" },
      { label: "Coiffure créative", detail: "Boucles, tresses, chignons ou volume", value: "50–90 €" },
    ],
    perks: [
      { num: "01", text: "45 minutes privatisées à ton rythme, loin du tumulte" },
      { num: "02", text: "Zéro case de genre : tu paies la coupe, jamais l'étiquette" },
      { num: "03", text: "Accompagnement bienveillant pour oser changer de tête" },
      { num: "04", text: "Réservation avec 10 € d'acompte (et troc possible !)" },
    ],
    ctaLabel: "Bloquer mon créneau sur Instagram",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  {
    id: "stand",
    num: "02",
    tabLabel: "Le Stand Cirque",
    tabSub: "Festivals • Sans RDV",
    icon: Tent,
    menuTitle: "TARIFS STAND",
    title: "Sous le parasol rouge de ma roulotte foraine !",
    tagline: "Mon vrai landau à roues débarque en concerts, marchés & festivals",
    image: "/images/about/about-work-10.jpg",
    imageAlt: "Le stand cirque nomade de Madame Merlin en plein air",
    accentBg: "bg-[#C9E7FF]",
    prices: [
      { label: "Coupe en événement", detail: "Coupe express & coiffant sans RDV", value: "25 €" },
      { label: "Coiffure flash festive", detail: "Tresses, mèches, paillettes & attaches", value: "Sur place" },
      { label: "Face painting & strass", detail: "Pour petits et grands jusqu'au soir", value: "Prix doux" },
    ],
    perks: [
      { num: "01", text: "Aucun rendez-vous : passe à l'improviste quand tu veux" },
      { num: "02", text: "Tarif spécial fête à 25 € la coupe sous le parasol" },
      { num: "03", text: "Parfait pour venir à plusieurs entre ami·es avant un concert" },
      { num: "04", text: "Toutes les dates du mois sont épinglées sur mon Instagram" },
    ],
    ctaLabel: "Voir les prochaines sorties du Stand",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  {
    id: "scene",
    num: "03",
    tabLabel: "Scène, SFX & Cours",
    tabSub: "Clips, Tournages & Flourens",
    icon: Film,
    menuTitle: "TARIFS CRÉATION",
    title: "Métamorphoses de cabaret, effets spéciaux & cours",
    tagline: "Plateaux de tournage, clips, drag, mariages décalés ou ateliers à Flourens",
    image: "/images/galerie/90.jpg",
    imageAlt: "Création cabaret punk tartan sur fond rayons de cirque",
    accentBg: "bg-[#FFE2CC]",
    prices: [
      { label: "Maquillage artistique", detail: "Graphique, cabaret, paillettes, bellypainting", value: "90–120 €" },
      { label: "Effets spéciaux (SFX)", detail: "Latex, prothèses, poilage & faux sang", value: "100–150 €" },
      { label: "Formule Makeup + Coiffure", detail: "Mise en beauté complète sur-mesure", value: "110–150 €" },
      { label: "Cours à Flourens (1h30–2h)", detail: "Solo ou tarif dégressif à 2 ou 3 ami·es", value: "70–100 €" },
    ],
    perks: [
      { num: "01", text: "Expérience clips, longs-métrages & grandes scènes (Arena)" },
      { num: "02", text: "Création de personnages de A à Z : coiffure, perruque, stylisme" },
      { num: "03", text: "Collaborations créatives possibles sous contrat Troc & Air" },
      { num: "04", text: "Cours particuliers ultra-ludiques à mon domicile de Flourens" },
    ],
    ctaLabel: "Discuter d'un projet ou d'un cours",
    ctaHref: "/contact",
    external: false,
  },
];

const UNIVERSE_CARDS = [
  {
    id: 0,
    num: "01",
    label: "Présentation",
    title: "Salut, moi c'est Madame Merlin !",
    desc: "Maquillage, coiffure, stylisme, direction artistique & aide aux décors : une approche joyeuse, léopard et décomplexée.",
    tags: ["Multi-casquettes", "Toulouse", "Créative"],
    src: "/images/services/0.jpg",
  },
  {
    id: 1,
    num: "02",
    label: "Maquilleuse",
    title: "Du trait graphique aux prothèses SFX",
    desc: "Tournages, shootings, événements, effets spéciaux ou cours particuliers pour apprendre à oser la couleur.",
    tags: ["SFX & Latex", "Face Painting", "Cours Flourens"],
    src: "/images/services/1.jpg",
  },
  {
    id: 2,
    num: "03",
    label: "Coiffeuse",
    title: "Coupes rebelles & volumes sculptés",
    desc: "Coupes punk/alternatives du quotidien, coiffures de scène extravagantes ou mariages hors des sentiers battus.",
    tags: ["Coupe 25€ / 35€", "Non-genré", "Volumes & Tresses"],
    src: "/images/services/2.jpg",
  },
  {
    id: 3,
    num: "04",
    label: "Styliste",
    title: "Identités visuelles, masques & costumes",
    desc: "Fille de costumière du Capitole, j'accompagne tes shootings et clips avec moodboards, accessoires et pièces fortes.",
    tags: ["Moodboard 30€", "Masques", "Direction Artistique"],
    src: "/images/services/3.jpg",
  },
  {
    id: 4,
    num: "05",
    label: "Mon Univers",
    title: "Pas de cases, coloré, festif & bienveillant",
    desc: "Des tarifs non-genrés, un accompagnement tout en douceur et des transformations qui te ressemblent vraiment.",
    tags: ["Safe Place", "Pas de cases", "DM moi <3"],
    src: "/images/services/4.jpg",
  },
];

export default function VariantC() {
  const [activeGuichet, setActiveGuichet] = useState<"atelier" | "stand" | "scene">("atelier");
  const [activeCard, setActiveCard] = useState(0);

  const displayFont = "font-[family-name:var(--font-shrikhand)]";
  const serifFont = "font-[family-name:var(--font-fraunces)]";
  const bodyFont = "font-[family-name:var(--font-dmsans)]";

  const currentGuichet =
    GUICHET_OPTIONS.find((g) => g.id === activeGuichet) ?? GUICHET_OPTIONS[0];
  const currentCard = UNIVERSE_CARDS[activeCard] ?? UNIVERSE_CARDS[0];

  return (
    <div
      data-prototype-variant="C"
      className={`min-h-screen w-full bg-[#FFF9F3] text-[#2A0D14] ${bodyFont} selection:bg-[#D91B26] selection:text-[#FFF9F3] overflow-x-hidden`}
    >
      {/* Top Cherry Ribbon */}
      <div className="bg-[#D91B26] text-[#FFF9F3] py-2 px-4 text-center text-xs sm:text-sm font-bold tracking-wide border-b-2 border-[#8E0E16]">
        ✧ Coupes Punk &amp; Alt non-genrées (35 €) • Stand Cirque sans RDV (25 €) • Toulouse &amp;
        Flourens ✧
      </div>

      {/* Crisp Risograph Header (Cherry Ink on Milk Cream) */}
      <header className="sticky top-0 z-40 bg-[#FFF9F3]/95 backdrop-blur-md border-b-2 border-[#D91B26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <Link href="/?variant=C" className="flex items-center gap-3 group cursor-pointer">
            <Image
              src="/logo.png"
              alt="Macaron Madame Merlin"
              width={56}
              height={56}
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain group-hover:rotate-12 transition-transform duration-300"
              priority
            />
            <div>
              <span className={`${displayFont} text-xl sm:text-2xl text-[#D91B26] block leading-none`}>
                Madame Merlin
              </span>
              <span className="text-xs font-bold text-[#8E2430]">
                Atelier &amp; Roulotte Foraine
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-1.5 rounded-full text-sm font-extrabold text-[#2A0D14] hover:bg-[#FFD4E4] hover:text-[#D91B26] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href="#guichet"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D91B26] text-[#FFF9F3] border-2 border-[#8E0E16] font-extrabold text-xs sm:text-sm shadow-[3px_3px_0_#FF8B4D] hover:bg-[#B8141E] transition-colors cursor-pointer"
          >
            Le Guichet
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* HERO — FULL-BLEED CANDY-PINK SUNBURST BANNER (DIRECT HOMAGE TO HER STAND BANNER!) */}
      <section
        className="relative bg-[#FFD4E4] pt-10 sm:pt-14 pb-16 px-4 sm:px-8 overflow-hidden"
        style={{
          backgroundImage:
            "repeating-conic-gradient(from 0deg at 72% 48%, rgba(255, 139, 77, 0.18) 0deg 10deg, transparent 10deg 20deg)",
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left 7 Columns: Groovy Cherry Display Typography & Risograph Stamps */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFF9F3] border-2 border-[#D91B26] text-[#D91B26] text-xs sm:text-sm font-extrabold shadow-[3px_3px_0_#D91B26]">
              <BannerDiamondStar className="w-4 h-4" />
              <span>Coiffure Alternative • Maquillage • Stand Cirque</span>
              <BannerDiamondStar className="w-4 h-4" />
            </div>

            <h1
              className={`${displayFont} text-5xl sm:text-6xl xl:text-[5.1rem] text-[#D91B26] leading-[1.03]`}
              style={{
                textShadow: "3px 3px 0px #FFF9F3, 6px 6px 0px #FF8B4D",
              }}
            >
              Coupes rebelles &amp; roulotte enchantée
            </h1>

            <p
              className={`${serifFont} italic font-semibold text-xl sm:text-2xl text-[#4A121D] leading-snug max-w-2xl`}
            >
              Bienvenue chez Madame Merlin : un cocon joyeux, punk et bienveillant à{" "}
              <span className="underline decoration-[#D91B26] decoration-2 underline-offset-4">
                Toulouse
              </span>{" "}
              pour changer de coupe sans cases ou se faire coiffer sous mon parasol forain !
            </p>

            {/* 3 Crisp Risograph Price Stamps */}
            <div className="flex flex-wrap gap-3 pt-1">
              <div className="px-4 py-2.5 rounded-2xl bg-[#C9E7FF] border-2 border-[#173963] text-[#173963] shadow-[4px_4px_0_#173963]">
                <span className="text-[11px] font-extrabold uppercase block">Stand Sans RDV</span>
                <span className={`${displayFont} text-xl`}>Coupe 25 €</span>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-[#FFF9F3] border-2 border-[#D91B26] text-[#D91B26] shadow-[4px_4px_0_#D91B26]">
                <span className="text-[11px] font-extrabold uppercase block">Atelier (45 min)</span>
                <span className={`${displayFont} text-xl`}>Coupe 35 €</span>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-[#FF8B4D] border-2 border-[#8E0E16] text-[#FFF9F3] shadow-[4px_4px_0_#8E0E16]">
                <span className="text-[11px] font-extrabold uppercase block">Zéro Étiquette</span>
                <span className={`${displayFont} text-xl`}>Non-Genré</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#D91B26] text-[#FFF9F3] border-2 border-[#8E0E16] font-extrabold text-sm uppercase tracking-wider shadow-[5px_5px_0_#FFF9F3] hover:bg-[#B3141D] transition-colors cursor-pointer"
              >
                Prendre RDV en DM Insta
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#guichet"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FFF9F3] text-[#D91B26] border-2 border-[#D91B26] font-extrabold text-sm uppercase tracking-wider shadow-[5px_5px_0_#FF8B4D] hover:bg-[#FFEBF2] transition-colors cursor-pointer"
              >
                Simuler ma séance
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Pill-Arch Portrait + Roulotte Sky-Blue Inset */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4">
            <div className="relative w-full max-w-[340px]">
              {/* Main Tall Pill-Arch Frame */}
              <div className="rounded-full border-[3px] border-[#D91B26] bg-[#FFF9F3] p-3.5 shadow-[10px_10px_0_#D91B26]">
                <div className="relative aspect-[3/4] rounded-full overflow-hidden border-2 border-[#D91B26]">
                  <Image
                    src="/images/madame-merlin.jpg"
                    alt="Madame Merlin lunettes œil-de-chat blanches et robe à pois sur fond orange"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 85vw, 350px"
                    priority
                  />
                </div>
              </div>

              {/* Overlapping Sky-Blue Roulotte Vignette Bottom-Left */}
              <div className="absolute -bottom-5 -left-4 sm:-left-8 w-44 sm:w-48 rounded-3xl border-[3px] border-[#173963] bg-[#C9E7FF] p-2.5 shadow-[6px_6px_0_#173963] -rotate-3 z-20">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#173963]">
                  <Image
                    src="/images/about/about-work-11.jpg"
                    alt="Madame Merlin en veste à pois verts devant son landau forain"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <p className="text-[11px] font-black text-center text-[#173963] uppercase mt-1.5">
                  Ma vraie roulotte !
                </p>
              </div>

              {/* Floating Rosette Logo Badge Top-Right */}
              <div className="absolute -top-4 -right-2 sm:-right-5 bg-[#FFF9F3] rounded-full p-2 border-[3px] border-[#D91B26] shadow-[4px_4px_0_#FF8B4D] rotate-6 z-20">
                <Image
                  src="/logo.png"
                  alt="Logo œil Madame Merlin"
                  width={68}
                  height={68}
                  className="w-15 h-15 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scalloped Wave Transition: Candy Pink -> Milk Cream */}
      <ScallopDivider fillTop="#FFD4E4" fillBottom="#FFF9F3" strokeColor="#D91B26" />

      {/* SECTION 2 — LE GUICHET DE LA ROULOTTE (OPEN 2-PAGE RISOGRAPH MENU!) */}
      <section id="guichet" className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#D91B26]">
            <BannerDiamondStar className="w-4 h-4" />
            Guichet Interactif
            <BannerDiamondStar className="w-4 h-4" />
          </span>
          <h2 className={`${displayFont} text-4xl sm:text-5xl text-[#D91B26] mt-1`}>
            Quelle formule te ferait plaisir ?
          </h2>
          <p className="text-base text-[#5D2430] font-medium mt-2">
            Clique sur un guichet pour ouvrir la fiche tarifs &amp; ses avantages sur-mesure !
          </p>
        </div>

        {/* Roulotte Booth Window Container */}
        <div className="max-w-6xl mx-auto">
          {/* Top 3 Ticket-Window Lever Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
            {GUICHET_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const selected = opt.id === activeGuichet;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveGuichet(opt.id)}
                  className={`p-4 sm:p-5 rounded-2xl border-[3px] text-left transition-all flex items-center gap-4 cursor-pointer ${
                    selected
                      ? "bg-[#D91B26] text-[#FFF9F3] border-[#8E0E16] shadow-[5px_5px_0_#FF8B4D] -translate-y-0.5"
                      : "bg-[#FFF9F3] text-[#2A0D14] border-[#D91B26] shadow-[4px_4px_0_#FFD4E4] hover:bg-[#FFF0F5]"
                  }`}
                >
                  <span
                    className={`${displayFont} text-2xl px-3 py-1 rounded-xl border-2 ${
                      selected
                        ? "bg-[#FFF9F3] text-[#D91B26] border-[#8E0E16]"
                        : "bg-[#FFD4E4] text-[#D91B26] border-[#D91B26]"
                    }`}
                  >
                    {opt.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-extrabold text-base sm:text-lg leading-tight flex items-center gap-2">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{opt.tabLabel}</span>
                    </div>
                    <div
                      className={`text-xs font-semibold mt-0.5 ${
                        selected ? "text-[#FFE3EC]" : "text-[#7A3341]"
                      }`}
                    >
                      {opt.tabSub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 2-Page Open Risograph Spread (Directly inspired by her pricing/0..5.jpg sheets!) */}
          <div className="rounded-[2rem] border-[3px] border-[#D91B26] bg-[#FFF9F3] shadow-[10px_10px_0_#D91B26] overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y-[3px] lg:divide-y-0 lg:divide-x-[3px] divide-[#D91B26]">
            {/* Left Page (5 cols): Authentic Pink/Blue Risograph Price Card */}
            <div className={`lg:col-span-5 ${currentGuichet.accentBg} p-6 sm:p-9 flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#D91B26] pb-3 mb-6">
                  <span className={`${displayFont} text-2xl sm:text-3xl text-[#D91B26]`}>
                    {currentGuichet.menuTitle}
                  </span>
                  <BannerDiamondStar className="w-6 h-6 text-[#D91B26]" />
                </div>

                <div className="space-y-5">
                  {currentGuichet.prices.map((p) => (
                    <div key={p.label} className="bg-[#FFF9F3]/90 rounded-2xl p-4 border-2 border-[#D91B26]">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-extrabold text-base text-[#2A0D14]">
                          {p.label}
                        </span>
                        <span className={`${displayFont} text-xl text-[#D91B26] shrink-0`}>
                          {p.value}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#6E303C] mt-1">{p.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-dashed border-[#D91B26] flex items-center justify-between text-xs font-extrabold text-[#8E1520]">
                <span>★ TARIFS 100 % NON-GENRÉS</span>
                <Link href="/tarifs" className="underline hover:text-[#2A0D14]">
                  Toute la grille →
                </Link>
              </div>
            </div>

            {/* Right Page (7 cols): Photo + Giant Groovy Numbered Perks */}
            <div className="lg:col-span-7 p-6 sm:p-9 bg-[#FFF9F3] flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="relative w-full sm:w-44 aspect-[4/5] rounded-3xl overflow-hidden border-[3px] border-[#D91B26] shadow-[5px_5px_0_#FF8B4D] shrink-0">
                  <Image
                    src={currentGuichet.image}
                    alt={currentGuichet.imageAlt}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <div>
                  <h3 className={`${displayFont} text-2xl sm:text-3xl text-[#D91B26] leading-tight`}>
                    {currentGuichet.title}
                  </h3>
                  <p className={`${serifFont} italic font-semibold text-base sm:text-lg text-[#5C222E] mt-2`}>
                    {currentGuichet.tagline}
                  </p>
                </div>
              </div>

              {/* Numbered Advantages (01..04 like her Instagram slides!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {currentGuichet.perks.map((perk) => (
                  <div
                    key={perk.num}
                    className="p-3.5 rounded-2xl bg-[#FFF0F5] border-2 border-[#D91B26]/30 flex items-start gap-3"
                  >
                    <span className={`${displayFont} text-xl text-[#D91B26] leading-none pt-0.5`}>
                      {perk.num}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-[#2A0D14] leading-snug">
                      {perk.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#FFD4E4]">
                <span className="text-xs font-extrabold text-[#7A3341]">
                  S&apos;informer n&apos;engage à rien !
                </span>
                {currentGuichet.external ? (
                  <a
                    href={currentGuichet.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D91B26] text-[#FFF9F3] border-2 border-[#8E0E16] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0_#FF8B4D] hover:bg-[#B2141E] transition-colors cursor-pointer"
                  >
                    {currentGuichet.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={currentGuichet.ctaHref}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D91B26] text-[#FFF9F3] border-2 border-[#8E0E16] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0_#FF8B4D] hover:bg-[#B2141E] transition-colors cursor-pointer"
                  >
                    {currentGuichet.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scalloped Wave Transition: Milk Cream -> Roulotte Sky Blue */}
      <ScallopDivider fillTop="#FFF9F3" fillBottom="#C9E7FF" strokeColor="#173963" />

      {/* SECTION 3 — ROULOTTE SKY-BLUE TAROT DECK + DYNAMIC STORY CARD */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#C9E7FF] text-[#173963]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Cols: Interactive Fan of Her 5 Real Illustrated Cards */}
          <div className="lg:col-span-7">
            <div className="relative h-[410px] sm:h-[490px] flex items-center justify-center">
              {UNIVERSE_CARDS.map((card, index) => {
                const total = UNIVERSE_CARDS.length;
                let diff = index - activeCard;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;
                const absDiff = Math.abs(diff);

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveCard(index)}
                    style={{
                      transform: `translate3d(calc(-50% + ${diff * 110}px), ${
                        absDiff * 16
                      }px, 0) rotate(${diff * 8}deg) scale(${
                        diff === 0 ? 1.04 : Math.max(0.8, 1 - absDiff * 0.08)
                      })`,
                      zIndex: 30 - absDiff * 5,
                    }}
                    className="absolute left-1/2 top-4 w-[230px] sm:w-[295px] aspect-[3/4] rounded-3xl overflow-hidden border-[3px] border-[#173963] bg-[#FFF9F3] shadow-[6px_6px_0_#173963] transition-transform duration-500 ease-out cursor-pointer focus:outline-none"
                    aria-label={`Afficher la carte ${card.label}`}
                  >
                    <Image
                      src={card.src}
                      alt={`Carte ${card.label} de Madame Merlin`}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  setActiveCard((p) => (p - 1 + UNIVERSE_CARDS.length) % UNIVERSE_CARDS.length)
                }
                className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-[#FFF9F3] text-[#173963] border-2 border-[#173963] shadow-[3px_3px_0_#173963] hover:bg-[#FFD4E4] transition-colors cursor-pointer"
                aria-label="Carte précédente"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveCard((p) => (p + 1) % UNIVERSE_CARDS.length)}
                className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-[#FFF9F3] text-[#173963] border-2 border-[#173963] shadow-[3px_3px_0_#173963] hover:bg-[#FFD4E4] transition-colors cursor-pointer"
                aria-label="Carte suivante"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Companion Story Readout so the Fan has Real Narrative Weight */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF9F3] border-2 border-[#173963] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0_#173963]">
                Tire une carte • {currentCard.num} / 05
              </span>
              <h2 className={`${displayFont} text-3xl sm:text-5xl text-[#D91B26] mt-4 leading-tight`}>
                Les 5 Facettes de Madame Merlin
              </h2>
            </div>

            {/* Active Card Companion Box */}
            <div className="rounded-3xl bg-[#FFF9F3] border-[3px] border-[#173963] p-6 sm:p-8 shadow-[8px_8px_0_#173963] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-widest text-[#D91B26]">
                  CARTE {currentCard.num} — {currentCard.label}
                </span>
                <BannerDiamondStar className="w-5 h-5 text-[#FF8B4D]" />
              </div>
              <h3 className={`${serifFont} font-black text-2xl text-[#173963]`}>
                {currentCard.title}
              </h3>
              <p className="text-sm sm:text-base text-[#27486B] font-medium leading-relaxed">
                {currentCard.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {currentCard.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#FFD4E4] border border-[#D91B26] text-xs font-extrabold text-[#D91B26]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Card Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {UNIVERSE_CARDS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                    activeCard === idx
                      ? "bg-[#D91B26] text-[#FFF9F3] border-[#173963]"
                      : "bg-[#FFF9F3] text-[#173963] border-[#173963] hover:bg-[#FFD4E4]"
                  }`}
                >
                  {c.num}. {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scalloped Wave Transition: Roulotte Sky Blue -> Milk Cream */}
      <ScallopDivider fillTop="#C9E7FF" fillBottom="#FFF9F3" strokeColor="#D91B26" />

      {/* SECTION 4 — GALERIE ACIDULÉE (ALTERNATING ARCHES & PILL FRAMES) */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#FF8B4D]">
              ✧ Portfolio Solaire &amp; Décalé ✧
            </span>
            <h2 className={`${displayFont} text-4xl sm:text-5xl text-[#D91B26] mt-1`}>
              Bonbons Visuels &amp; Looks
            </h2>
          </div>
          <Link
            href="/galerie"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFD4E4] text-[#D91B26] border-2 border-[#D91B26] font-extrabold text-xs sm:text-sm uppercase shadow-[4px_4px_0_#D91B26] hover:bg-[#D91B26] hover:text-[#FFF9F3] transition-colors self-start cursor-pointer"
          >
            Explorer les 107 créations
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CURATED_GALLERY.slice(0, 6).map((photo, idx) => {
            const shapeClass =
              idx % 3 === 0
                ? "rounded-t-full rounded-b-3xl"
                : idx % 3 === 1
                ? "rounded-[2.5rem]"
                : "rounded-full";
            const shadowClass =
              idx % 2 === 0
                ? "shadow-[7px_7px_0_#FFD4E4]"
                : "shadow-[7px_7px_0_#C9E7FF]";

            return (
              <div key={photo.id} className="group space-y-3">
                <div
                  className={`relative aspect-[4/5] overflow-hidden border-[3px] border-[#D91B26] bg-[#FFD4E4] ${shapeClass} ${shadowClass}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                  />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#FFF9F3] border-2 border-[#D91B26] text-xs font-extrabold text-[#D91B26]">
                    {photo.tag}
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-2 text-center px-2">
                  <span className={`${displayFont} text-lg text-[#FF8B4D]`}>
                    {photo.id}.
                  </span>
                  <h3 className="font-extrabold text-base text-[#2A0D14]">
                    {photo.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5 — CARNET D'OR & AFFICHE DE TOURNAGES */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#FFEBF2] border-t-2 border-[#D91B26]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Speech-Card Love Notes */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#D91B26]">
                ✧ 100 % d&apos;avis 5 étoiles ✧
              </span>
              <h2 className={`${displayFont} text-3xl sm:text-5xl text-[#D91B26] mt-1`}>
                Le Carnet d&apos;Or
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CURATED_TESTIMONIALS.slice(0, 4).map((t) => (
                <div
                  key={t.author}
                  className="bg-[#FFF9F3] rounded-3xl p-6 border-2 border-[#D91B26] shadow-[5px_5px_0_#FF8B4D] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#FF8B4D] mb-3">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm font-semibold text-[#2A0D14] leading-relaxed">
                      « {t.quote} »
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t-2 border-dashed border-[#FFD4E4] flex items-center justify-between text-xs">
                    <span className={`${displayFont} text-sm text-[#D91B26]`}>
                      {t.author}
                    </span>
                    <span className="font-bold text-[#7A3341]">{t.vibe}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Bold Cherry Poster for Clips & Cinema */}
          <div className="lg:col-span-5 bg-[#D91B26] text-[#FFF9F3] rounded-[2rem] p-6 sm:p-9 border-[3px] border-[#8E0E16] shadow-[8px_8px_0_#FF8B4D]">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-[#FFD4E4] text-[#D91B26] text-xs font-extrabold uppercase">
                Clips, Scène &amp; SFX
              </span>
              <BannerDiamondStar className="w-5 h-5 text-[#FFD4E4]" />
            </div>
            <h3 className={`${displayFont} text-3xl text-[#FFF9F3] mb-6`}>
              Sur les Plateaux
            </h3>

            <div className="divide-y divide-[#FFF9F3]/25">
              {FEATURED_PROJECTS.slice(0, 5).map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between gap-3 group hover:bg-white/10 px-2 rounded-xl transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-extrabold text-sm sm:text-base text-[#FFF9F3]">
                      {p.title}
                    </div>
                    <div className="text-xs text-[#FFD4E4] font-medium">
                      {p.client} • {p.role}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#FFD4E4] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#FFF9F3]/25 flex items-center gap-2.5 text-xs text-[#FFE5EE] font-semibold">
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>Collaborations &amp; Troc créatif sous contrat Troc &amp; Air</span>
            </div>
          </div>
        </div>
      </section>

      {/* Scalloped Wave Transition into Candy Footer */}
      <ScallopDivider fillTop="#FFEBF2" fillBottom="#FFD4E4" strokeColor="#D91B26" />

      {/* CANDY-PINK FINALE FOOTER */}
      <footer className="bg-[#FFD4E4] pt-12 pb-28 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto bg-[#FFF9F3] border-[3px] border-[#D91B26] rounded-[2.5rem] p-8 sm:p-12 shadow-[10px_10px_0_#D91B26] text-center space-y-6">
          <Image
            src="/logo.png"
            alt="Macaron Madame Merlin"
            width={80}
            height={80}
            className="w-18 h-18 mx-auto object-contain"
          />
          <h2 className={`${displayFont} text-3xl sm:text-5xl text-[#D91B26]`}>
            On papote de ta prochaine coupe ?
          </h2>

          <div className="flex flex-wrap justify-center gap-5 text-xs sm:text-sm font-bold text-[#5E232F]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D91B26]" />
              Croix-Daurade (Toulouse) &amp; Flourens
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D91B26]" />
              RDV Atelier 45 min • Stand sans RDV
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#D91B26] text-[#FFF9F3] border-2 border-[#8E0E16] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0_#FF8B4D] hover:bg-[#B3141E] transition-colors cursor-pointer"
            >
              DM Instagram @madame.merlin
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C9E7FF] text-[#173963] border-2 border-[#173963] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0_#173963] hover:bg-[#B5DDFF] transition-colors cursor-pointer"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="pt-6 border-t-2 border-[#FFD4E4] flex flex-wrap justify-center gap-6 text-xs font-extrabold uppercase text-[#7A3341]">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#D91B26]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
