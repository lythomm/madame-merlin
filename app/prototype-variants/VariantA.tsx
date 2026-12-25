"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  Tent,
  Ticket,
  ArrowUpRight,
  MapPin,
  Calendar,
  Film,
  Users,
  Check,
  Copy,
} from "lucide-react";
import {
  NAV_ITEMS,
  INSTAGRAM_URL,
  CONTACT_EMAIL,
  STAND_HIGHLIGHTS,
  ATELIER_HIGHLIGHTS,
  TICKETS_TARIFS,
  FEATURED_PROJECTS,
  CURATED_TESTIMONIALS,
} from "../prototype-data";

/** Crisp 4-point French cabaret diamond star (matches her hand-painted stand banner) */
function CabaretStar({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1C13.6 7.9 16.1 10.4 23 12C16.1 13.6 13.6 16.1 12 23C10.4 16.1 7.9 13.6 1 12C7.9 10.4 10.4 7.9 12 1Z" />
    </svg>
  );
}

/** 8-point starburst ornament for seals & playbill dividers */
function SunburstRosette({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0L14.2 7.5L20.5 3.5L16.5 9.8L24 12L16.5 14.2L20.5 20.5L14.2 16.5L12 24L9.8 16.5L3.5 20.5L7.5 14.2L0 12L7.5 9.8L3.5 3.5L9.8 7.5Z" />
    </svg>
  );
}

/** Polychrome Draped Scalloped Chapiteau Valance (Vermilion, Ivory, Tangerine & Peacock Emerald) */
function ChapiteauValance({ inverted = false }: { inverted?: boolean }) {
  const patternId = inverted
    ? "nouveau-cirque-valance-inv"
    : "nouveau-cirque-valance-top";
  return (
    <div
      className={`w-full overflow-hidden select-none leading-none ${
        inverted ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-13 block"
      >
        <defs>
          <pattern
            id={patternId}
            x="0"
            y="0"
            width="192"
            height="68"
            patternUnits="userSpaceOnUse"
          >
            {/* Scallop 1: Poppy Crimson */}
            <path
              d="M0 0 H48 V28 A24 24 0 0 1 0 28 Z"
              fill="#C41E26"
              stroke="#221218"
              strokeWidth="1.4"
            />
            <path
              d="M6 0 V26 A18 18 0 0 0 42 26 V0"
              fill="none"
              stroke="#FFF9EE"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
              opacity="0.65"
            />
            {/* Scallop 2: Sunlit Ivory */}
            <path
              d="M48 0 H96 V28 A24 24 0 0 1 48 28 Z"
              fill="#FFF9EE"
              stroke="#221218"
              strokeWidth="1.4"
            />
            <path
              d="M54 0 V26 A18 18 0 0 0 90 26 V0"
              fill="none"
              stroke="#C41E26"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
              opacity="0.5"
            />
            {/* Scallop 3: Peacock Emerald */}
            <path
              d="M96 0 H144 V28 A24 24 0 0 1 96 28 Z"
              fill="#0B5644"
              stroke="#221218"
              strokeWidth="1.4"
            />
            <path
              d="M102 0 V26 A18 18 0 0 0 138 26 V0"
              fill="none"
              stroke="#FFE89E"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
              opacity="0.6"
            />
            {/* Scallop 4: Tangerine Apricot */}
            <path
              d="M144 0 H192 V28 A24 24 0 0 1 144 28 Z"
              fill="#E86528"
              stroke="#221218"
              strokeWidth="1.4"
            />
            <path
              d="M150 0 V26 A18 18 0 0 0 186 26 V0"
              fill="none"
              stroke="#FFF9EE"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
              opacity="0.65"
            />
            {/* Fine Brass Tassel Drops */}
            <line
              x1="24"
              y1="52"
              x2="24"
              y2="58"
              stroke="#221218"
              strokeWidth="1.2"
            />
            <circle
              cx="24"
              cy="61"
              r="3.2"
              fill="#E5A019"
              stroke="#221218"
              strokeWidth="1.1"
            />
            <line
              x1="72"
              y1="52"
              x2="72"
              y2="58"
              stroke="#221218"
              strokeWidth="1.2"
            />
            <circle
              cx="72"
              cy="61"
              r="3.2"
              fill="#C41E26"
              stroke="#221218"
              strokeWidth="1.1"
            />
            <line
              x1="120"
              y1="52"
              x2="120"
              y2="58"
              stroke="#221218"
              strokeWidth="1.2"
            />
            <circle
              cx="120"
              cy="61"
              r="3.2"
              fill="#E5A019"
              stroke="#221218"
              strokeWidth="1.1"
            />
            <line
              x1="168"
              y1="52"
              x2="168"
              y2="58"
              stroke="#221218"
              strokeWidth="1.2"
            />
            <circle
              cx="168"
              cy="61"
              r="3.2"
              fill="#0B5644"
              stroke="#221218"
              strokeWidth="1.1"
            />
          </pattern>
        </defs>
        <rect width="1440" height="68" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/** Delicate Harlequin Diamond Trim (Losanges de Cirque) */
function HarlequinTrim() {
  return (
    <div
      className="w-full overflow-hidden select-none leading-none border-y border-[#221218]/20 bg-[#FFF9EE]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 20"
        preserveAspectRatio="none"
        className="w-full h-3.5 sm:h-4 block"
      >
        <defs>
          <pattern
            id="harlequin-losanges"
            x="0"
            y="0"
            width="96"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <polygon points="16,1 32,10 16,19 0,10" fill="#C41E26" />
            <polygon points="48,1 64,10 48,19 32,10" fill="#0B5644" />
            <polygon points="80,1 96,10 80,19 64,10" fill="#E5A019" />
          </pattern>
        </defs>
        <rect width="1440" height="20" fill="url(#harlequin-losanges)" />
      </svg>
    </div>
  );
}

/** Spinning Circular Showbill Seal */
function RotatingShowbillSeal() {
  return (
    <div
      className="relative w-26 h-26 sm:w-28 sm:h-28 rounded-full bg-[#FFE89E] text-[#221218] shadow-[0_10px_24px_rgba(34,18,24,0.18)] border border-[#221218]/30 flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-1.5 rounded-full border border-dashed border-[#C41E26]/50" />
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id="seal-circle-path"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#221218"
          fontSize="9.6"
          fontWeight="700"
          letterSpacing="2.3"
        >
          <textPath href="#seal-circle-path" startOffset="0%">
            TROC &amp; FUN • ZÉRO CASE • TOULOUSE •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#C41E26]">
        <SunburstRosette className="w-6 h-6" />
        <span className="text-[9px] font-bold tracking-widest uppercase text-[#221218] mt-0.5">
          100% SAFE
        </span>
      </div>
    </div>
  );
}

/** Crisp SVG Ticket Barcode Bars */
function TicketBarcode({ className = "w-20 h-6" }: { className?: string }) {
  const bars = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2];
  let x = 0;
  return (
    <svg
      viewBox="0 0 64 18"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {bars.map((w, idx) => {
        const currentX = x;
        x += w + (idx % 2 === 0 ? 1.4 : 2);
        return (
          <rect
            key={idx}
            x={currentX}
            y={idx % 5 === 0 ? 0 : 1}
            width={w * 0.85}
            height={idx % 5 === 0 ? 18 : 15}
            rx="0.4"
          />
        );
      })}
    </svg>
  );
}

/**
 * 4-quadrant pure CSS radial-gradient mask for authentic concave die-cut ticket corners
 * & semicircular tear-line notches (zero fake colored circle overlays, 100% cross-browser).
 */
const PASS_BODY_MASK: CSSProperties = {
  WebkitMaskImage: [
    "radial-gradient(circle 10px at 0 0, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 100% 0, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 0 100%, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 100% 100%, transparent 10.5px, #000 11px)",
  ].join(", "),
  maskImage: [
    "radial-gradient(circle 10px at 0 0, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 100% 0, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 0 100%, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 100% 100%, transparent 10.5px, #000 11px)",
  ].join(", "),
  WebkitMaskSize: "51% 51%",
  maskSize: "51% 51%",
  WebkitMaskPosition: "top left, top right, bottom left, bottom right",
  maskPosition: "top left, top right, bottom left, bottom right",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

const STUB_MASK: CSSProperties = {
  WebkitMaskImage: [
    "radial-gradient(circle 11px at 0 0, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 100% 0, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 0 100%, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 100% 100%, transparent 9.5px, #000 10px)",
  ].join(", "),
  maskImage: [
    "radial-gradient(circle 11px at 0 0, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 100% 0, transparent 9.5px, #000 10px)",
    "radial-gradient(circle 11px at 0 100%, transparent 10.5px, #000 11px)",
    "radial-gradient(circle 10px at 100% 100%, transparent 9.5px, #000 10px)",
  ].join(", "),
  WebkitMaskSize: "51% 51%",
  maskSize: "51% 51%",
  WebkitMaskPosition: "top left, top right, bottom left, bottom right",
  maskPosition: "top left, top right, bottom left, bottom right",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

type TicketCategory = "all" | "coiffure" | "makeup" | "cours";

interface EnrichedTicketMeta {
  code: string;
  serial: string;
  category: Exclude<TicketCategory, "all">;
  venue: string;
  duration: string;
  paperBg: string;
  spineBg: string;
  spineText: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  featured?: boolean;
  guichetSummary: string;
  extras: string[];
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

const TICKET_META: Record<string, EnrichedTicketMeta> = {
  "N° 01": {
    code: "N° 01",
    serial: "MM-3101",
    category: "coiffure",
    venue: "Stand Landau • Festivals",
    duration: "Sans RDV • Express",
    paperBg: "bg-[#FFF4E4]",
    spineBg: "bg-[#C41E26]",
    spineText: "text-[#FFF9EE]",
    accentColor: "text-[#C41E26]",
    badgeBg: "bg-[#C41E26]",
    badgeText: "text-[#FFF9EE]",
    guichetSummary:
      "Passe à l'improviste sous le grand parasol rouge de mon landau forain ! Coupe fraîche & coiffant en plein air, ambiance concert ou marché créateurs.",
    extras: [
      "Aucun rendez-vous requis",
      "Tarif doux festival unique : 25 €",
      "Dates épinglées chaque 1er du mois sur Insta",
    ],
    ctaLabel: "Voir le planning du Stand sur Instagram",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  "N° 02": {
    code: "N° 02",
    serial: "MM-3102",
    category: "coiffure",
    venue: "Atelier Croix-Daurade",
    duration: "Sur RDV • ~45 min",
    paperBg: "bg-[#FFF9DF]",
    spineBg: "bg-[#0B5644]",
    spineText: "text-[#FFF9EE]",
    accentColor: "text-[#0B5644]",
    badgeBg: "bg-[#0B5644]",
    badgeText: "text-[#FFE89E]",
    featured: true,
    guichetSummary:
      "45 minutes rien que pour toi au calme à Croix-Daurade : coupe punk, mulet, shag, courte ou graphique. Tu paies la coupe, jamais le genre !",
    extras: [
      "Option Coupe + Soin complet : 40 €",
      "Option Barbe au coupe-choux : 12 €",
      "Acompte 10 € • Troc & Air bienvenu",
    ],
    ctaLabel: "Réserver mon créneau Atelier en DM",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  "N° 03": {
    code: "N° 03",
    serial: "MM-3103",
    category: "coiffure",
    venue: "Atelier ou Événement",
    duration: "Sur-mesure • Scène",
    paperBg: "bg-[#FDF0EC]",
    spineBg: "bg-[#9E1B3E]",
    spineText: "text-[#FFF9EE]",
    accentColor: "text-[#9E1B3E]",
    badgeBg: "bg-[#9E1B3E]",
    badgeText: "text-[#FFF9EE]",
    guichetSummary:
      "Sculptures capillaires, cornes punk, tresses graphiques, volumes rétro ou mariages joyeusement décalés qui tiennent jusqu'au bout de la nuit.",
    extras: [
      "Attaches, boucles, volumes & accessoires",
      "Formule Coiffure + Maquillage : 110 – 150 €",
      "Essai & moodboard personnalisés possibles",
    ],
    ctaLabel: "Parler de ma coiffure sur Instagram",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  "N° 04": {
    code: "N° 04",
    serial: "MM-3104",
    category: "makeup",
    venue: "Atelier, Loge ou Domicile",
    duration: "Création • 1h à 1h30",
    paperBg: "bg-[#ECF7F1]",
    spineBg: "bg-[#0B5644]",
    spineText: "text-[#FFF9EE]",
    accentColor: "text-[#0B5644]",
    badgeBg: "bg-[#0B5644]",
    badgeText: "text-[#FFF9EE]",
    guichetSummary:
      "Du liner graphique ultra-coloré aux métamorphoses cabaret, drag king/queen, Pierrot moderne, paillettes biodégradables ou bellypainting.",
    extras: [
      "Maquillage beauté & événement dès 60 €",
      "Création cabaret / drag / artistique : 90 – 120 €",
      "Produits pro haute tenue scène & photo",
    ],
    ctaLabel: "Réserver un maquillage en DM",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
  "N° 05": {
    code: "N° 05",
    serial: "MM-3105",
    category: "makeup",
    venue: "Plateau, Clip & Cinéma",
    duration: "SFX • Sur devis pro",
    paperBg: "bg-[#FBF1E1]",
    spineBg: "bg-[#221218]",
    spineText: "text-[#FFE89E]",
    accentColor: "text-[#C41E26]",
    badgeBg: "bg-[#221218]",
    badgeText: "text-[#FFE89E]",
    guichetSummary:
      "Formée aux effets spéciaux à l'Atelier 69 (Paris) : prothèses, latex, blessures, faux sang, poilage, vieillissement et créatures fantastiques.",
    extras: [
      "Clips musicaux, courts & longs-métrages",
      "Particuliers (Halloween / soirée) : 100 – 150 €",
      "Devis journée / demi-journée pour productions",
    ],
    ctaLabel: "Demander un devis Tournage / SFX",
    ctaHref: "/contact",
    external: false,
  },
  "N° 06": {
    code: "N° 06",
    serial: "MM-3106",
    category: "cours",
    venue: "Flourens (près Toulouse)",
    duration: "1h30 à 2h • Ludique",
    paperBg: "bg-[#FFF6D9]",
    spineBg: "bg-[#C8501B]",
    spineText: "text-[#FFF9EE]",
    accentColor: "text-[#A83E10]",
    badgeBg: "bg-[#C8501B]",
    badgeText: "text-[#FFF9EE]",
    guichetSummary:
      "Apprends à apprivoiser tes pinceaux, oser les fards pop et tracer des liners impeccables, en solo ou en moment complice avec tes ami·es !",
    extras: [
      "Matériel & pinceaux mis à disposition",
      "2 parcours : Beauté débutant ou Artistique niv. 1 & 2",
      "Tarif dégressif dès 2 ou 3 participant·es",
    ],
    ctaLabel: "Offrir ou réserver un cours en DM",
    ctaHref: INSTAGRAM_URL,
    external: true,
  },
};

const PARADE_SHOWCASE = [
  {
    roman: "NUMÉRO I",
    src: "/images/galerie/89.jpg",
    title: "Cabaret Tartan & Fraise Pierrot",
    tag: "Cirque & Drag",
  },
  {
    roman: "NUMÉRO II",
    src: "/images/galerie/102.jpg",
    title: "Damier, Étoiles & Cornes Punk",
    tag: "Coupe & Colo Punk",
  },
  {
    roman: "NUMÉRO III",
    src: "/images/galerie/92.jpg",
    title: "Ondes Émeraude & Pois Graphiques",
    tag: "Cabaret Pop",
  },
  {
    roman: "NUMÉRO IV",
    src: "/images/galerie/30.jpg",
    title: "Acrobaties & Masque Turquoise",
    tag: "Mime & Scène",
  },
  {
    roman: "NUMÉRO V",
    src: "/images/galerie/53.jpg",
    title: "Éclat Citron & Fard Solaire",
    tag: "Shooting Éditorial",
  },
  {
    roman: "NUMÉRO VI",
    src: "/images/galerie/97.jpg",
    title: "Sculpture Florale & Clous Punk",
    tag: "Coiffure Punk-Fée",
  },
];

const COURS_GROUP_RATES: Record<1 | 2 | 3, { beaute: string; artistique: string }> = {
  1: { beaute: "90 € / pers.", artistique: "100 € / pers." },
  2: { beaute: "80 € / pers.", artistique: "90 € / pers." },
  3: { beaute: "70 € / pers.", artistique: "80 € / pers." },
};

export default function VariantA() {
  const [ticketCategory, setTicketCategory] = useState<TicketCategory>("all");
  const [selectedCode, setSelectedCode] = useState<string>("N° 02");
  const [coursCount, setCoursCount] = useState<1 | 2 | 3>(2);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const displayFont = "font-[family-name:var(--font-kalnia)]";
  const serifFont = "font-[family-name:var(--font-fraunces)]";
  const bodyFont = "font-[family-name:var(--font-bricolage)]";
  const monoFont = "font-[family-name:var(--font-spacemono)]";

  const visibleTickets = TICKETS_TARIFS.filter((t) => {
    if (ticketCategory === "all") return true;
    const meta = TICKET_META[t.code];
    return meta?.category === ticketCategory;
  });

  const activeTicket =
    TICKETS_TARIFS.find((t) => t.code === selectedCode) ?? TICKETS_TARIFS[1];
  const activeMeta = TICKET_META[activeTicket.code] ?? TICKET_META["N° 02"];

  const handleSelectCategory = (cat: TicketCategory) => {
    setTicketCategory(cat);
    const matching = TICKETS_TARIFS.filter(
      (t) => cat === "all" || TICKET_META[t.code]?.category === cat
    );
    if (matching.length > 0 && !matching.some((t) => t.code === selectedCode)) {
      setSelectedCode(matching[0].code);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <div
      data-prototype-variant="A"
      className={`min-h-screen w-full bg-[#FFF9EE] text-[#221218] ${bodyFont} selection:bg-[#C41E26] selection:text-[#FFF9EE] overflow-x-hidden`}
    >
      {/* Top Polychrome Draped Chapiteau Valance */}
      <ChapiteauValance />

      {/* Airy French Nouveau-Cirque Editorial Masthead */}
      <header className="sticky top-0 z-40 bg-[#FFF9EE]/92 backdrop-blur-md border-b border-[#221218]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/?variant=A"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E26] rounded-lg"
          >
            <Image
              src="/logo.png"
              alt="Macaron œil sacré Madame Merlin"
              width={52}
              height={52}
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 object-contain transition-transform duration-300 group-hover:rotate-6"
              priority
            />
            <div className="min-w-0">
              <span
                className={`${displayFont} font-bold text-base sm:text-xl text-[#221218] tracking-tight block leading-none truncate`}
              >
                Madame Merlin
              </span>
              <span
                className={`${monoFont} text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#6B3A44] block mt-1 truncate`}
              >
                Toulouse • Atelier &amp; Stand
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#221218] hover:text-[#C41E26] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41E26]"
              >
                <CabaretStar className="w-3 h-3 text-[#E5A019] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href="#billetterie"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#0B5644]/35 bg-[#ECF7F1] text-[#0B5644] text-xs font-bold uppercase tracking-wider whitespace-nowrap hover:bg-[#0B5644] hover:text-[#FFF9EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5644]"
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Billets</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3.5 sm:px-5 py-2.5 rounded-full bg-[#C41E26] text-[#FFF9EE] text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(196,30,38,0.5)] hover:bg-[#A3161D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E26]"
            >
              <span>Prendre RDV</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* HERO — OPEN-AIR "PISTE AUX ÉTOILES" THEATRICAL STAGE (ZERO NEWSPAPER BOXES!) */}
      <section
        className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-8 overflow-hidden"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 76% 42%, rgba(232, 101, 40, 0.14) 0%, rgba(229, 160, 25, 0.08) 34%, transparent 66%)",
            "radial-gradient(circle at 15% 20%, rgba(11, 86, 68, 0.07) 0%, transparent 48%)",
          ].join(", "),
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Columns: Flamboyant French Showbill Editorial Lockup */}
          <div className="lg:col-span-7 space-y-6">
            {/* Ornamental Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFDF8] border border-[#C41E26]/30 shadow-[0_4px_14px_rgba(34,18,24,0.06)]">
              <CabaretStar className="w-3.5 h-3.5 text-[#C41E26]" />
              <span
                className={`${monoFont} text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F161D]`}
              >
                Nouveau Cirque Capillaire &amp; Cabaret Solaire
              </span>
              <CabaretStar className="w-3.5 h-3.5 text-[#0B5644]" />
            </div>

            {/* Ringmaster Italic Intro + Kalnia Flared Display Title */}
            <div className="space-y-2">
              <p
                className={`${serifFont} italic font-medium text-lg sm:text-2xl text-[#63333D]`}
              >
                Mesdames, Messieurs &amp; Créatures magnifiques, entrez chez
              </p>
              <h1
                className={`${displayFont} font-bold text-5xl sm:text-7xl xl:text-[5.35rem] tracking-[-0.025em] leading-[0.94] text-[#221218] text-balance`}
              >
                Madame{" "}
                <span className="text-[#C41E26] relative inline-block">
                  Merlin
                  <svg
                    viewBox="0 0 220 14"
                    fill="none"
                    className="w-full h-2.5 sm:h-3.5 mt-0.5 text-[#E5A019]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C58 2 158 2 217 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p
                className={`${serifFont} italic font-semibold text-xl sm:text-2xl text-[#0B5644] pt-1 leading-snug`}
              >
                Coupes punk &amp; alternatives sans genre, stand landau forain
                &amp; métamorphoses de scène à Toulouse.
              </p>
            </div>

            {/* Warm Editorial Story Copy */}
            <p className="text-base sm:text-lg text-[#3D2229] leading-relaxed max-w-2xl">
              Loin des salons formatés et des grilles genrées : diplômée en
              coiffure et formée aux effets spéciaux, je t&apos;accueille en
              toute bienveillance dans ma{" "}
              <strong className="font-bold text-[#0B5644]">
                loge-atelier de Croix-Daurade
              </strong>{" "}
              ou en plein air sous le parasol rouge de mon{" "}
              <strong className="font-bold text-[#C41E26]">
                vrai landau de cirque
              </strong>
              .
            </p>

            {/* 3 Curvilinear Collector Medallion Stamps (Replacing Rigid Newspaper Table!) */}
            <div className="flex flex-wrap items-stretch gap-3.5 pt-1">
              <div className="relative rounded-2xl bg-[#FFFDF8] border border-[#C41E26]/30 px-4 py-3 shadow-[0_10px_24px_-12px_rgba(196,30,38,0.22)] flex items-center gap-3">
                <span
                  className={`${displayFont} font-bold text-2xl sm:text-3xl text-[#C41E26] leading-none`}
                >
                  25 €
                </span>
                <div className="leading-tight">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#221218] block">
                    Coupe au Stand
                  </span>
                  <span className="text-xs text-[#63333D]">
                    En festival • Sans RDV
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl bg-[#0B5644] text-[#FFF9EE] px-4 py-3 shadow-[0_12px_26px_-12px_rgba(11,86,68,0.45)] flex items-center gap-3">
                <span
                  className={`${displayFont} font-bold text-2xl sm:text-3xl text-[#FFE89E] leading-none`}
                >
                  35 €
                </span>
                <div className="leading-tight">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFF9EE] block">
                    Coupe à l&apos;Atelier
                  </span>
                  <span className="text-xs text-[#D5EFE7]">
                    Croix-Daurade • 45 min
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl bg-[#FFF4E0] border border-[#E5A019]/45 px-4 py-3 flex items-center gap-2.5">
                <CabaretStar className="w-5 h-5 text-[#C8501B] shrink-0" />
                <div className="leading-tight">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#221218] block">
                    100 % Non-Genré
                  </span>
                  <span className="text-xs text-[#63333D]">
                    Même coupe, même prix
                  </span>
                </div>
              </div>
            </div>

            {/* Stage CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-[#C41E26] text-[#FFF9EE] font-bold text-sm uppercase tracking-wider shadow-[0_14px_28px_-8px_rgba(196,30,38,0.55)] hover:bg-[#A3161D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E26]"
              >
                <Sparkles className="w-4 h-4 text-[#FFE89E]" />
                <span>Réserver en DM Instagram</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#billetterie"
                className="inline-flex items-center gap-2.5 min-h-[50px] px-6 py-3.5 rounded-full bg-[#FFFDF8] text-[#221218] border border-[#221218]/25 font-bold text-sm uppercase tracking-wider shadow-[0_10px_24px_-12px_rgba(34,18,24,0.18)] hover:border-[#0B5644] hover:bg-[#ECF7F1] hover:text-[#0B5644] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5644]"
              >
                <Ticket className="w-4 h-4 text-[#C41E26]" />
                <span>Ouvrir la Billetterie</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Proscenium Stage Arch + Below-Stage Dual Cameo Strip */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4">
            <div className="relative w-full max-w-[370px]">
              {/* Subtle Backstage Sunburst Halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-t-full rounded-b-[3rem] opacity-75 pointer-events-none"
                style={{
                  backgroundImage:
                    "repeating-conic-gradient(from 0deg at 50% 44%, rgba(229, 160, 25, 0.16) 0deg 10deg, transparent 10deg 20deg)",
                }}
              />

              {/* Main Tall Peacock-Emerald & Brass Proscenium Stage Arch */}
              <div className="relative rounded-t-full rounded-b-[2rem] bg-[#0B5644] p-3.5 pb-4 shadow-[0_26px_55px_-16px_rgba(34,18,24,0.34)] border border-[#221218]/25">
                {/* Inner Delicate Gold Filigree Arch */}
                <div className="pointer-events-none absolute inset-2 rounded-t-full rounded-b-[1.6rem] border border-[#FFE89E]/40" />

                <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl overflow-hidden border border-[#FFE89E]/60 bg-[#E86528]">
                  <Image
                    src="/images/about/about-3.jpg"
                    alt="Madame Merlin souriante en robe à gros pois noirs et blancs sur fond tangerine solaire"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 85vw, 370px"
                    priority
                  />
                </div>

                {/* Unobstructed Footlight Marquee Bulbs Bar */}
                <div className="mt-3.5 px-3 flex items-center justify-between text-[#FFF9EE]">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFE89E] shadow-[0_0_8px_#FFE89E]" />
                    <span className="w-2 h-2 rounded-full bg-[#E86528]" />
                  </div>
                  <span
                    className={`${monoFont} text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE89E] whitespace-nowrap`}
                  >
                    La Maîtresse de Piste
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#E86528]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFE89E] shadow-[0_0_8px_#FFE89E]" />
                  </div>
                </div>
              </div>

              {/* Below-Stage Theatrical Dual-Cameo Strip (100% unobstructed, distinct from Variant C!) */}
              <div className="relative z-20 mt-3.5 grid grid-cols-2 gap-3">
                <div className="relative rounded-2xl bg-[#FFFDF8] p-2 shadow-[0_14px_28px_-10px_rgba(34,18,24,0.22)] border border-[#221218]/20">
                  <div className="pointer-events-none absolute inset-1 rounded-xl border border-dashed border-[#C41E26]/30" />
                  <div className="relative aspect-[16/11] rounded-xl overflow-hidden">
                    <Image
                      src="/images/about/about-work-10.jpg"
                      alt="Coupe en plein air sous le parasol rouge du landau forain"
                      fill
                      className="object-cover"
                      sizes="180px"
                    />
                  </div>
                  <p
                    className={`${monoFont} text-[9.5px] font-bold uppercase tracking-wider text-center text-[#C41E26] mt-1.5`}
                  >
                    Stand Landau • 25&nbsp;€
                  </p>
                </div>

                <div className="relative rounded-2xl bg-[#FFFDF8] p-2 shadow-[0_14px_28px_-10px_rgba(34,18,24,0.22)] border border-[#221218]/20">
                  <div className="pointer-events-none absolute inset-1 rounded-xl border border-dashed border-[#0B5644]/35" />
                  <div className="relative aspect-[16/11] rounded-xl overflow-hidden">
                    <Image
                      src="/images/galerie/91.jpg"
                      alt="Création cabaret pois et sphères émeraude par Madame Merlin"
                      fill
                      className="object-cover object-top"
                      sizes="180px"
                    />
                  </div>
                  <p
                    className={`${monoFont} text-[9.5px] font-bold uppercase tracking-wider text-center text-[#0B5644] mt-1.5`}
                  >
                    Cabaret &amp; Scène
                  </p>
                </div>
              </div>

              {/* Top-Right Rotating Showbill Seal */}
              <div className="absolute -top-4 -right-2 sm:-right-6 z-20">
                <RotatingShowbillSeal />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HARLEQUIN TRIM + JEWEL EMERALD KINETIC THEATRE RIBBON */}
      <HarlequinTrim />
      <div className="w-full bg-[#0B5644] text-[#FFF9EE] py-3 overflow-hidden select-none">
        <div
          className={`flex w-max animate-prototype-marquee items-center gap-8 ${monoFont} text-xs font-bold uppercase tracking-[0.2em]`}
        >
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 shrink-0">
              <span className="text-[#FFE89E]">
                COUPES PUNK, MULLETS &amp; SHAGS
              </span>
              <CabaretStar className="w-3.5 h-3.5 text-[#E86528]" />
              <span>STAND LANDAU SANS RDV : 25 €</span>
              <CabaretStar className="w-3.5 h-3.5 text-[#FFE89E]" />
              <span className="text-[#FFE89E]">
                LOGE ATELIER CROIX-DAURADE : 35 €
              </span>
              <CabaretStar className="w-3.5 h-3.5 text-[#E86528]" />
              <span>BARBE AU COUPE-CHOUX : 12 €</span>
              <CabaretStar className="w-3.5 h-3.5 text-[#FFE89E]" />
              <span className="text-[#FFE89E]">
                CABARET, DRAG, CLIPS &amp; EFFETS SPÉCIAUX
              </span>
              <CabaretStar className="w-3.5 h-3.5 text-[#E86528]" />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2 — ACTE I & ACTE II : LES DEUX DÉCORS DU SPECTACLE */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3DC] border border-[#E5A019]/45 text-xs font-bold uppercase tracking-[0.18em] text-[#7A3E0A] mb-4">
            <Tent className="w-4 h-4 text-[#C41E26]" />
            <span>Deux Scènes • Une Même Paire de Ciseaux</span>
          </div>
          <h2
            className={`${displayFont} font-bold text-4xl sm:text-6xl tracking-[-0.02em] text-[#221218] leading-[0.98] text-balance`}
          >
            En Plein Air ou En Loge&nbsp;?
          </h2>
          <p
            className={`${serifFont} italic text-lg sm:text-xl text-[#5E353E] mt-3`}
          >
            Retrouve-moi à l&apos;improviste en festival ou en tête-à-tête tout
            en douceur à Toulouse.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-stretch">
          {/* ACTE I — LE STAND LANDAU FORAIN */}
          <article className="relative rounded-[2rem] bg-[#FFFDF8] border border-[#C41E26]/25 shadow-[0_22px_50px_-20px_rgba(196,30,38,0.2)] overflow-hidden flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-[#C41E26]/15 z-10" />

            <div>
              {/* Poppy Crimson Velvet Stage Header */}
              <div className="bg-[#C41E26] text-[#FFF9EE] px-6 sm:px-8 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CabaretStar className="w-4 h-4 text-[#FFE89E]" />
                  <span
                    className={`${monoFont} text-xs sm:text-sm font-bold uppercase tracking-[0.16em]`}
                  >
                    Acte I • Plein Air
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FFE89E] text-[#221218] text-xs font-extrabold uppercase tracking-wider">
                  Sans RDV • 25 €
                </span>
              </div>

              <div className="p-6 sm:p-9 space-y-6">
                {/* Arched Stage Window Pair: Red Parasol + Hand-Painted Pram */}
                <div className="grid grid-cols-12 gap-3.5 items-end">
                  <div className="col-span-7 relative aspect-[4/3] rounded-t-[3.5rem] rounded-b-2xl overflow-hidden border border-[#221218]/20 shadow-sm">
                    <Image
                      src="/images/about/about-work-10.jpg"
                      alt="Coupe en plein air sous le grand parasol rouge du stand Madame Merlin"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 55vw, 340px"
                    />
                  </div>
                  <div className="col-span-5 relative aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden border border-[#221218]/20 shadow-sm">
                    <Image
                      src="/images/about/about-work-7.jpg"
                      alt="Détail du landau forain peint Madame Merlin à franges de velours"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 40vw, 230px"
                    />
                  </div>
                </div>

                <div>
                  <h3
                    className={`${displayFont} font-bold text-2xl sm:text-3xl text-[#221218] leading-tight`}
                  >
                    Le Stand Landau en Festival
                  </h3>
                  <p className="text-[#553139] text-sm sm:text-base mt-2 leading-relaxed">
                    Mon authentique landau à roues peint à la main, habillé de
                    velours à franges et coiffé de son parasol vermillon, pose
                    son miroir dans les concerts, marchés et festivals !
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm sm:text-base text-[#221218]">
                  {STAND_HIGHLIGHTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CabaretStar className="w-4 h-4 text-[#C41E26] shrink-0 mt-1" />
                      <span className="font-medium">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 sm:px-9 py-4 bg-[#FFF3E6] border-t border-[#C41E26]/15 flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E3038] inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#C41E26]" />
                Agenda épinglé chaque mois sur Insta
              </span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-extrabold uppercase tracking-wider text-[#C41E26] hover:underline cursor-pointer"
              >
                <span>Voir les prochaines dates</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* ACTE II — LA LOGE ATELIER CROIX-DAURADE */}
          <article className="relative rounded-[2rem] bg-[#FFFDF8] border border-[#0B5644]/25 shadow-[0_22px_50px_-20px_rgba(11,86,68,0.2)] overflow-hidden flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-[#0B5644]/15 z-10" />

            <div>
              {/* Peacock Emerald Velvet Stage Header */}
              <div className="bg-[#0B5644] text-[#FFF9EE] px-6 sm:px-8 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CabaretStar className="w-4 h-4 text-[#FFE89E]" />
                  <span
                    className={`${monoFont} text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FFE89E]`}
                  >
                    Acte II • En Loge
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FFF9EE] text-[#0B5644] text-xs font-extrabold uppercase tracking-wider">
                  Sur RDV • 35 €
                </span>
              </div>

              <div className="p-6 sm:p-9 space-y-6">
                <div className="grid grid-cols-12 gap-3.5 items-end">
                  <div className="col-span-7 relative aspect-[4/3] rounded-t-[3.5rem] rounded-b-2xl overflow-hidden border border-[#221218]/20 shadow-sm">
                    <Image
                      src="/images/galerie/102.jpg"
                      alt="Coupe et coloration punk damier, étoiles et cornes par Madame Merlin"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 55vw, 340px"
                    />
                  </div>
                  <div className="col-span-5 relative aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden border border-[#221218]/20 shadow-sm">
                    <Image
                      src="/images/about/about-0.png"
                      alt="Madame Merlin en tablier terracotta à l'atelier"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 40vw, 230px"
                    />
                  </div>
                </div>

                <div>
                  <h3
                    className={`${displayFont} font-bold text-2xl sm:text-3xl text-[#221218] leading-tight`}
                  >
                    La Loge-Atelier à Croix-Daurade
                  </h3>
                  <p className="text-[#553139] text-sm sm:text-base mt-2 leading-relaxed">
                    Une bulle calme et bienveillante de 45 minutes rien que pour
                    toi : coupe punk ou douce, mulet, cheveux courts, couleur
                    créative ou rasage barbe au coupe-choux.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm sm:text-base text-[#221218]">
                  {ATELIER_HIGHLIGHTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CabaretStar className="w-4 h-4 text-[#0B5644] shrink-0 mt-1" />
                      <span className="font-medium">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 sm:px-9 py-4 bg-[#ECF7F1] border-t border-[#0B5644]/15 flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B5644] inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C41E26]" />
                Toulouse (Croix-Daurade) &amp; Flourens
              </span>
              <Link
                href="/tarifs"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-extrabold uppercase tracking-wider text-[#0B5644] hover:underline cursor-pointer"
              >
                <span>Toutes les formules</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <HarlequinTrim />

      {/* SECTION 3 — SIGNATURE CENTERPIECE: LA GRANDE BILLETTERIE FORAINE INTERACTIVE */}
      <section
        id="billetterie"
        className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F5E7CE] relative overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(255, 249, 238, 0.75) 0%, transparent 70%)",
        }}
      >
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C41E26] mb-2">
              <CabaretStar className="w-3.5 h-3.5" />
              <span className={monoFont}>
                Guichet Officiel • Tarifs 100 % Non-Genrés
              </span>
              <CabaretStar className="w-3.5 h-3.5" />
            </div>
            <h2
              className={`${displayFont} font-bold text-4xl sm:text-6xl tracking-[-0.02em] text-[#221218] text-balance`}
            >
              Prends ton Billet&nbsp;!
            </h2>
            <p className="mt-3 text-[#4F2D35] text-base sm:text-lg font-medium">
              Ici on ne facture jamais ton genre : clique sur un billet pour le{" "}
              <strong className="text-[#0B5644]">composter</strong> et afficher
              tous les détails de ta séance au guichet.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="group"
            aria-label="Filtrer les billets par prestation"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          >
            {[
              { id: "all" as const, label: "Tous les Billets (6)" },
              { id: "coiffure" as const, label: "Coupes & Coiffure" },
              { id: "makeup" as const, label: "Maquillage & SFX" },
              { id: "cours" as const, label: "Cours à Flourens" },
            ].map((tab) => {
              const active = ticketCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C41E26] ${
                    active
                      ? "bg-[#221218] text-[#FFE89E] shadow-[0_8px_18px_-6px_rgba(34,18,24,0.45)]"
                      : "bg-[#FFFDF8] text-[#221218] border border-[#221218]/20 hover:border-[#C41E26]/50 hover:bg-[#FFF9EE]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* DIE-CUT COLLECTOR TICKETS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
            {visibleTickets.map((ticket) => {
              const meta = TICKET_META[ticket.code] ?? TICKET_META["N° 02"];
              const isSelected = selectedCode === ticket.code;

              return (
                <div
                  key={ticket.code}
                  className="relative"
                  style={{
                    filter: isSelected
                      ? "drop-shadow(1px 0 0 rgba(11,86,68,0.65)) drop-shadow(-1px 0 0 rgba(11,86,68,0.65)) drop-shadow(0 1px 0 rgba(11,86,68,0.65)) drop-shadow(0 -1px 0 rgba(11,86,68,0.65)) drop-shadow(0 18px 28px rgba(11,86,68,0.2))"
                      : "drop-shadow(1px 0 0 rgba(34,18,24,0.26)) drop-shadow(-1px 0 0 rgba(34,18,24,0.26)) drop-shadow(0 1px 0 rgba(34,18,24,0.26)) drop-shadow(0 -1px 0 rgba(34,18,24,0.26)) drop-shadow(0 12px 22px rgba(34,18,24,0.1))",
                  }}
                >
                  {/* Featured Top Ribbon Badge for N° 02 */}
                  {meta.featured && (
                    <div className="absolute -top-3 right-6 sm:right-43 z-20 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#C41E26] text-[#FFF9EE] text-[10px] font-extrabold uppercase tracking-widest shadow-sm pointer-events-none">
                      <CabaretStar className="w-3 h-3 text-[#FFE89E]" />
                      <span>Favori de l&apos;Atelier</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedCode(ticket.code)}
                    aria-pressed={isSelected}
                    className="group w-full text-left flex flex-col sm:flex-row items-stretch cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5644] rounded-xl"
                  >
                    {/* LEFT + CENTER MAIN PASS BODY (True CSS Mask Concave Corners & Perforation Notches) */}
                    <div
                      style={PASS_BODY_MASK}
                      className={`relative flex-1 flex items-stretch ${meta.paperBg}`}
                    >
                      {/* Inner Letterpress Guilloché Keyline */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-[7px] border ${
                          isSelected
                            ? "border-[#0B5644]/40"
                            : "border-[#221218]/15"
                        }`}
                      />

                      {/* Left Vertical Serial Spine */}
                      <div
                        className={`w-9 sm:w-10 ${meta.spineBg} ${meta.spineText} flex items-center justify-center shrink-0 select-none py-3`}
                      >
                        <span
                          className={`-rotate-90 whitespace-nowrap ${monoFont} text-[9.5px] font-bold uppercase tracking-[0.2em]`}
                        >
                          {ticket.code} • SANS GENRE
                        </span>
                      </div>

                      {/* Center Ticket Content */}
                      <div className="flex-1 p-4 sm:p-5 sm:pr-6 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm ${meta.badgeBg} ${meta.badgeText} ${monoFont} text-[10px] font-bold uppercase tracking-wider`}
                            >
                              {ticket.badge}
                            </span>

                            {isSelected && (
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border border-[#0B5644] bg-[#ECF7F1] text-[#0B5644] ${monoFont} text-[9.5px] font-bold uppercase tracking-widest`}
                              >
                                <Check className="w-3 h-3" />
                                Composté
                              </span>
                            )}
                          </div>

                          <h3
                            className={`${displayFont} font-bold text-xl sm:text-[1.35rem] text-[#221218] leading-snug`}
                          >
                            {ticket.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#4D2C34] mt-1 leading-relaxed">
                            {ticket.subtitle}
                          </p>
                        </div>

                        {/* Micro Metadata Spec Bar (Self-contained chips so wrapping never leaves a dangling bullet) */}
                        <div
                          className={`pt-2.5 border-t border-[#221218]/12 flex flex-wrap items-center gap-1.5 ${monoFont} text-[10px] font-bold uppercase tracking-wider text-[#5F3942]`}
                        >
                          <span className="px-2 py-0.5 rounded bg-[#221218]/[0.055]">
                            {meta.venue}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#221218]/[0.055]">
                            {meta.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* DETACHABLE RIGHT PERFORATED STUB (Hinges subtly on hover / punch!) */}
                    <div
                      style={STUB_MASK}
                      className={`relative sm:w-[156px] ${meta.paperBg} border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-[#221218]/30 px-4 py-4 flex sm:flex-col items-center justify-between sm:justify-center text-center gap-2 shrink-0 origin-bottom-left transition-transform duration-200 ${
                        isSelected
                          ? "sm:rotate-[2deg] sm:translate-x-0.5 bg-[#FFFDF9]"
                          : "sm:group-hover:rotate-[1.8deg] sm:group-hover:translate-x-0.5"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[7px] border border-[#221218]/12"
                      />

                      <div className="flex sm:flex-col items-center gap-2 sm:gap-1">
                        <Scissors className="w-3.5 h-3.5 text-[#C41E26] sm:mb-0.5 shrink-0" />
                        <span
                          className={`${displayFont} font-bold whitespace-nowrap ${
                            ticket.price.includes("–")
                              ? "text-lg sm:text-[1.2rem]"
                              : "text-xl sm:text-2xl"
                          } ${meta.accentColor} leading-none`}
                        >
                          {ticket.price.replace(/ /g, "\u00A0")}
                        </span>
                      </div>

                      <div className="flex flex-col items-end sm:items-center gap-1">
                        <TicketBarcode className="w-18 h-4 text-[#221218]/70 hidden sm:block" />
                        <span
                          className={`${monoFont} text-[9.5px] font-bold uppercase tracking-widest ${
                            isSelected ? "text-[#0B5644]" : "text-[#63333D]"
                          }`}
                        >
                          {isSelected ? "Au guichet ↓" : `#${meta.serial}`}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* LIVE INTERACTIVE "GUICHET DE RÉSERVATION" RECEIPT BAR */}
          <div className="mt-10 relative rounded-[1.75rem] bg-[#FFFDF8] border border-[#221218]/20 shadow-[0_22px_50px_-18px_rgba(34,18,24,0.18)] overflow-hidden">
            <div className="pointer-events-none absolute inset-2 rounded-[1.35rem] border border-dashed border-[#0B5644]/25" />

            <div className="relative p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left 7 Cols: Selected Ticket Live Breakdown */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`px-3 py-1 rounded-full bg-[#0B5644] text-[#FFE89E] ${monoFont} text-[11px] font-bold uppercase tracking-widest`}
                  >
                    Billet Composté • {activeTicket.code}
                  </span>
                  <span
                    className={`${monoFont} text-xs font-bold uppercase tracking-wider text-[#63333D]`}
                  >
                    Série #{activeMeta.serial}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3
                    className={`${displayFont} font-bold text-2xl sm:text-3xl text-[#221218]`}
                  >
                    {activeTicket.title}
                  </h3>
                  <span
                    className={`${displayFont} font-bold text-2xl text-[#C41E26]`}
                  >
                    {activeTicket.price}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#4A2A32] leading-relaxed">
                  {activeMeta.guichetSummary}
                </p>

                {/* Interactive Group-Size Simulator when N° 06 (Cours de Maquillage) is selected! */}
                {activeTicket.code === "N° 06" && (
                  <div className="p-4 rounded-2xl bg-[#FFF6D9] border border-[#E5A019]/45 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#221218] inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#C8501B]" />
                        Simuler le tarif dégressif entre ami·es :
                      </span>
                      <div className="inline-flex rounded-full bg-[#FFFDF8] p-1 border border-[#221218]/15">
                        {([1, 2, 3] as const).map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setCoursCount(n)}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                              coursCount === n
                                ? "bg-[#C8501B] text-[#FFF9EE]"
                                : "text-[#221218] hover:bg-[#FFF3DC]"
                            }`}
                          >
                            {n === 1 ? "Solo" : `${n} ami·es`}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      <div className="px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#221218]/10 flex items-center justify-between">
                        <span className="font-semibold text-[#4A2A32]">
                          Beauté débutant
                        </span>
                        <span className="font-extrabold text-[#C8501B]">
                          {COURS_GROUP_RATES[coursCount].beaute}
                        </span>
                      </div>
                      <div className="px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#221218]/10 flex items-center justify-between">
                        <span className="font-semibold text-[#4A2A32]">
                          Artistique niv. 1 &amp; 2
                        </span>
                        <span className="font-extrabold text-[#0B5644]">
                          {COURS_GROUP_RATES[coursCount].artistique}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {activeMeta.extras.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-2 rounded-xl bg-[#FAF3E6] text-xs font-semibold text-[#221218] flex items-start gap-2"
                    >
                      <CabaretStar className="w-3.5 h-3.5 text-[#0B5644] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right 5 Cols: Guichet Actions */}
              <div className="lg:col-span-5 lg:border-l border-[#221218]/15 lg:pl-8 flex flex-col gap-3.5">
                <span
                  className={`${serifFont} italic text-base text-[#5E353E]`}
                >
                  S&apos;informer n&apos;engage à rien — glisse un mot avec ton
                  envie !
                </span>

                {activeMeta.external ? (
                  <a
                    href={activeMeta.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 rounded-full bg-[#C41E26] text-[#FFF9EE] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_24px_-8px_rgba(196,30,38,0.55)] hover:bg-[#A3161D] transition-colors cursor-pointer text-center"
                  >
                    <span>{activeMeta.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                ) : (
                  <Link
                    href={activeMeta.ctaHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 rounded-full bg-[#C41E26] text-[#FFF9EE] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_24px_-8px_rgba(196,30,38,0.55)] hover:bg-[#A3161D] transition-colors cursor-pointer text-center"
                  >
                    <span>{activeMeta.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                )}

                <Link
                  href="/tarifs"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#ECF7F1] text-[#0B5644] border border-[#0B5644]/30 font-bold text-xs uppercase tracking-wider hover:bg-[#0B5644] hover:text-[#FFF9EE] transition-colors cursor-pointer text-center"
                >
                  <span>
                    Carte complète (soins, barbe 12 €, couleurs &amp; cours)
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — PEACOCK-EMERALD VELVET SHOWCASE: "LA PARADE DES MÉTAMORPHOSES" */}
      <section
        className="py-20 sm:py-28 px-4 sm:px-8 bg-[#0B4F3F] text-[#FFF9EE] relative overflow-hidden"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 50% 15%, rgba(255, 232, 158, 0.14) 0%, transparent 58%)",
            "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255, 249, 238, 0.035) 0deg 9deg, transparent 9deg 18deg)",
          ].join(", "),
        }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFE89E] text-[#221218] text-xs font-extrabold uppercase tracking-widest">
                <CabaretStar className="w-3.5 h-3.5 text-[#C41E26]" />
                <span>Galerie des Attractions</span>
              </div>
              <h2
                className={`${displayFont} font-bold text-4xl sm:text-6xl tracking-[-0.02em] text-[#FFF9EE] leading-none`}
              >
                La Parade des Looks
              </h2>
              <p
                className={`${serifFont} italic text-lg sm:text-xl text-[#D4EFE7] max-w-xl`}
              >
                Coupes rebelles, cabaret à gros pois, drag flamboyant &amp;
                créatures de scène.
              </p>
            </div>

            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full bg-[#FFF9EE] text-[#221218] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_14px_30px_-10px_rgba(0,0,0,0.4)] hover:bg-[#FFE89E] transition-colors self-start cursor-pointer"
            >
              <span>Explorer les 107 photos</span>
              <ArrowUpRight className="w-4 h-4 text-[#C41E26]" />
            </Link>
          </div>

          {/* 6 Arched Proscenium Gallery Frames */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {PARADE_SHOWCASE.map((card) => (
              <Link
                key={card.roman}
                href="/galerie"
                className="group relative rounded-t-[9rem] rounded-b-3xl bg-[#FFF9EE] text-[#221218] p-4 pb-5 shadow-[0_22px_45px_-16px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE89E]"
              >
                <div className="pointer-events-none absolute inset-2 rounded-t-[8.6rem] rounded-b-2xl border border-[#221218]/15" />

                {/* Arched Stage Portrait */}
                <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-xl overflow-hidden border border-[#221218]/20 bg-[#221218]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                  />
                  {/* Brass Plaque Pill */}
                  <span
                    className={`absolute top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#221218]/85 text-[#FFE89E] backdrop-blur-xs ${monoFont} text-[10px] font-bold uppercase tracking-widest`}
                  >
                    {card.roman}
                  </span>
                </div>

                {/* Caption Plaque */}
                <div className="mt-4 text-center px-2 space-y-1">
                  <span
                    className={`${monoFont} text-[10px] font-bold uppercase tracking-[0.18em] text-[#C41E26] block`}
                  >
                    {card.tag}
                  </span>
                  <h3
                    className={`${serifFont} font-bold text-lg sm:text-xl text-[#221218] group-hover:text-[#0B5644] transition-colors`}
                  >
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HarlequinTrim />

      {/* SECTION 5 — PROGRAMME DE SCÈNE & CINÉMA + OVATIONS DU PUBLIC */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto space-y-24">
        {/* French Cabaret & Cinema Playbill */}
        <div className="relative rounded-[2.25rem] bg-[#FFFDF8] border border-[#221218]/20 p-6 sm:p-12 shadow-[0_24px_55px_-22px_rgba(34,18,24,0.16)]">
          <div className="pointer-events-none absolute inset-2.5 rounded-[1.85rem] border border-dashed border-[#C41E26]/25" />

          <div className="relative border-b border-[#221218]/15 pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C41E26]">
                <Film className="w-4 h-4" />
                <span className={monoFont}>
                  Clips Musicaux • Cinéma • Grandes Scènes
                </span>
              </div>
              <h2
                className={`${displayFont} font-bold text-3xl sm:text-5xl text-[#221218]`}
              >
                Programme de Scène
              </h2>
              <p className="text-sm sm:text-base text-[#5E353E] max-w-2xl">
                Fille de costumière du Théâtre du Capitole et formée à
                l&apos;Atelier 69 (Paris), j&apos;accompagne artistes,
                réalisateur·ices et tournages pour créer des personnages
                mémorables.
              </p>
            </div>
            <span
              className={`${monoFont} text-xs font-bold uppercase tracking-widest text-[#0B5644] shrink-0`}
            >
              Visionner les extraits ↗
            </span>
          </div>

          <div className="relative divide-y divide-[#221218]/12">
            {FEATURED_PROJECTS.map((proj, idx) => (
              <a
                key={proj.title}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-3 sm:px-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-2 group hover:bg-[#FFF4DF] transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`${monoFont} text-xs font-bold text-[#C41E26] shrink-0`}
                  >
                    ACTE 0{idx + 1}
                  </span>
                  <div>
                    <span
                      className={`${displayFont} font-bold text-lg sm:text-xl text-[#221218] group-hover:text-[#C41E26] transition-colors`}
                    >
                      {proj.title}
                    </span>
                    <span
                      className={`${serifFont} italic text-sm sm:text-base text-[#5E353E] block sm:inline sm:ml-3`}
                    >
                      avec {proj.client}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-auto">
                  <span className="px-3 py-1 rounded-full bg-[#ECF7F1] text-[#0B5644] text-xs font-bold">
                    {proj.role}
                  </span>
                  <span
                    className={`${monoFont} text-xs font-bold text-[#5E353E]`}
                  >
                    {proj.year}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#C41E26] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Testimonials — Ovations sous le Chapiteau */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#0B5644]">
              <CabaretStar className="w-3.5 h-3.5 text-[#E5A019]" />
              <span className={monoFont}>Ovations du Public • 5/5</span>
              <CabaretStar className="w-3.5 h-3.5 text-[#E5A019]" />
            </div>
            <h2
              className={`${displayFont} font-bold text-3xl sm:text-5xl text-[#221218] mt-2`}
            >
              Les Échos du Chapiteau
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CURATED_TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <article
                key={t.author}
                className="relative rounded-3xl bg-[#FFFDF8] border border-[#221218]/15 p-7 shadow-[0_18px_40px_-18px_rgba(34,18,24,0.14)] flex flex-col justify-between"
              >
                <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#E5A019]/30" />

                <div className="relative">
                  <div
                    className="flex items-center gap-1.5 text-[#E5A019] mb-4"
                    aria-label="Note de 5 étoiles sur 5"
                  >
                    {[...Array(5)].map((_, s) => (
                      <CabaretStar key={s} className="w-4 h-4" />
                    ))}
                  </div>
                  <p
                    className={`${serifFont} italic font-medium text-base sm:text-lg text-[#221218] leading-relaxed`}
                  >
                    « {t.quote} »
                  </p>
                </div>

                <div className="relative mt-6 pt-4 border-t border-[#221218]/12 flex items-center justify-between gap-2">
                  <span
                    className={`font-bold text-sm uppercase tracking-wider ${
                      idx === 1 ? "text-[#0B5644]" : "text-[#C41E26]"
                    }`}
                  >
                    {t.author}
                  </span>
                  <span
                    className={`${monoFont} text-[10.5px] font-bold uppercase tracking-wider text-[#63333D]`}
                  >
                    {t.vibe}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINALE CURTAIN CALL FOOTER (pb-28 clears fixed PrototypeSwitcher) */}
      <ChapiteauValance inverted />
      <footer className="bg-[#1E1016] text-[#FFF9EE] pt-16 pb-28 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-7">
          <div className="inline-flex flex-col items-center gap-3">
            <Image
              src="/logo.png"
              alt="Macaron Madame Merlin"
              width={84}
              height={84}
              className="w-20 h-20 object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
            />
            <span
              className={`${monoFont} text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFE89E]`}
            >
              Croix-Daurade • Flourens • Festivals d&apos;Occitanie
            </span>
          </div>

          <h2
            className={`${displayFont} font-bold text-3xl sm:text-5xl text-[#FFF9EE] leading-tight text-balance`}
          >
            Prêt·e à Entrer sous le Chapiteau&nbsp;?
          </h2>

          <p className="text-[#E6D6D9] max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Particuliers (coupes non-genrées, coiffures, cours) : écris-moi en
            DM sur Instagram. Tournages, festivals &amp; pros : copie mon
            adresse email directe !
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[50px] px-8 py-3.5 rounded-full bg-[#C41E26] text-[#FFF9EE] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_12px_28px_-6px_rgba(196,30,38,0.6)] hover:bg-[#E86528] transition-colors cursor-pointer"
            >
              <span>DM Instagram @madame.merlin</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 min-h-[50px] px-7 py-3.5 rounded-full bg-transparent border border-[#FFE89E]/55 text-[#FFE89E] font-bold text-xs sm:text-sm tracking-wider hover:bg-[#FFE89E] hover:text-[#1E1016] transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copiedEmail ? "Email copié !" : CONTACT_EMAIL}</span>
            </button>
          </div>

          <div className="pt-8 border-t border-[#FFF9EE]/15 flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-[#CBB8BC]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-1 hover:text-[#FFE89E] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
