"use client";

import { useEffect, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PrototypeVariantOption {
  key: "A" | "B" | "C";
  name: string;
  vibe: string;
}

export const PROTOTYPE_VARIANTS: PrototypeVariantOption[] = [
  {
    key: "A",
    name: "Nouveau Cirque & Cabaret Solaire",
    vibe: "Arches de scène, velours émeraude & billetterie foraine",
  },
  {
    key: "B",
    name: "Fanzine Punk & Collage Pop",
    vibe: "Polaroids scotchés, Bento pop, damier & marqueur",
  },
  {
    key: "C",
    name: "La Roulotte & Guichet Rose",
    vibe: "Pastel forain, guichet interactif & cartes tarot",
  },
];

export default function PrototypeSwitcher({
  current,
}: {
  current: "A" | "B" | "C";
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentIndex = PROTOTYPE_VARIANTS.findIndex((v) => v.key === current);
  const activeVariant = PROTOTYPE_VARIANTS[currentIndex] ?? PROTOTYPE_VARIANTS[0];

  const selectVariant = useCallback(
    (nextKey: "A" | "B" | "C") => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("variant", nextKey);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [pathname, router, searchParams]
  );

  const cycle = useCallback(
    (delta: number) => {
      const len = PROTOTYPE_VARIANTS.length;
      const nextIdx = (currentIndex + delta + len) % len;
      selectVariant(PROTOTYPE_VARIANTS[nextIdx].key);
    },
    [currentIndex, selectVariant]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycle(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        cycle(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycle]);

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Comparateur de prototypes de landing page"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] max-w-[95vw]"
    >
      <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 rounded-full bg-[#111111]/95 text-white border border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md font-sans">
        <button
          type="button"
          onClick={() => cycle(-1)}
          className="p-2 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors cursor-pointer"
          aria-label="Variante précédente (flèche gauche)"
          title="Variante précédente (←)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Quick variant pills */}
        <div className="flex items-center gap-1">
          {PROTOTYPE_VARIANTS.map((v) => {
            const isSelected = v.key === current;
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => selectVariant(v.key)}
                className={`w-7 h-7 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#FFE45E] text-[#111111]"
                    : "bg-white/10 text-white/75 hover:bg-white/20"
                }`}
                aria-pressed={isSelected}
                title={`${v.key} — ${v.name}`}
              >
                {v.key}
              </button>
            );
          })}
        </div>

        <div className="px-2 text-left leading-tight hidden sm:block min-w-[210px]">
          <div className="text-xs font-semibold tracking-wide text-white">
            {activeVariant.key} — {activeVariant.name}
          </div>
          <div className="text-[11px] text-white/65 truncate">
            {activeVariant.vibe}
          </div>
        </div>

        <div className="px-1.5 text-xs font-semibold text-white sm:hidden">
          {activeVariant.name}
        </div>

        <button
          type="button"
          onClick={() => cycle(1)}
          className="p-2 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors cursor-pointer"
          aria-label="Variante suivante (flèche droite)"
          title="Variante suivante (→)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
