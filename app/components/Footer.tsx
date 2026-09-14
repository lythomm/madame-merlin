"use client";

import { Fragment } from "react";
import Link from "next/link";

interface CreditItem {
  label: string;
  href?: string;
  external?: boolean;
}

interface CreditSection {
  label: string;
  items: CreditItem[];
}

const CREDITS: CreditSection[] = [
  {
    label: "liens",
    items: [
      { label: "Projets", href: "/#projets" },
      { label: "Services", href: "/#services" },
      { label: "Prestations & Tarifs", href: "/tarifs" },
      { label: "Galerie", href: "/galerie" },
      { label: "À Propos", href: "/apropos" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "adresse e-mail",
    items: [
      {
        label: "contact@madame-merlin.fr",
        href: "mailto:contact@madame-merlin.fr",
        external: true,
      },
    ],
  },
  {
    label: "localisation",
    items: [{ label: "Toulouse, France" }],
  },
  {
    label: "réseaux",
    items: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/madame.merlin/",
        external: true,
      },
      {
        label: "Facebook",
        href: "https://www.instagram.com/madame.merlin/",
        external: true,
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-black text-[#f0e4d1] pt-28 sm:pt-36 pb-8 px-6 z-10 select-none">
      {/* Cinematic Title */}
      <div className="text-center mb-24">
        <h2 className="font-serif text-6xl sm:text-8xl font-normal uppercase text-primary">
          THE END
        </h2>
      </div>

      {/* Film End Credits Single Grid */}
      <div className="max-w-2xl mx-auto w-full grid grid-cols-2 gap-x-8 sm:gap-x-14 gap-y-12 sm:gap-y-16">
        {CREDITS.map((section, idx) => (
          <Fragment key={idx}>
            <div className="text-right font-italianno text-3xl sm:text-4xl text-[#f0e4d1]">
              {section.label}
            </div>

            <div className="text-left flex flex-col gap-2.5 font-sans text-xs sm:text-sm uppercase tracking-[0.2em] text-[#f0e4d1]/90 pt-2.5">
              {section.items.map((item, i) => {
                if (!item.href) {
                  return <span key={i}>{item.label}</span>;
                }

                if (item.external) {
                  return (
                    <a
                      key={i}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors break-all"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={i}
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </Fragment>
        ))}
      </div>

      {/* Discreet bottom copyright line */}
      <div className="mt-28 sm:mt-36 pt-8 border-t border-[#f0e4d1]/10 text-center font-sans text-[11px] uppercase tracking-[0.25em] text-[#f0e4d1]/40">
        <p>Madame Merlin &copy; {new Date().getFullYear()} &mdash; Tous droits réservés</p>
      </div>
    </footer>
  );
}
