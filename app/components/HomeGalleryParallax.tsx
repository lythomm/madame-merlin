"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface GalleryItem {
  id: number;
  src: string;
  depth: "fg" | "mid" | "bg";
  aspect: string;
  sizeClass: string;
  offsetClass: string;
}

const ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "/images/galerie/94.jpg",
    depth: "bg",
    aspect: "aspect-[3/4]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-10",
  },
  {
    id: 2,
    src: "/images/galerie/11.jpg",
    depth: "fg",
    aspect: "aspect-square",
    sizeClass: "col-span-1 md:col-span-5",
    offsetClass: "z-30 md:-mt-12 md:-ml-8 shadow-2xl md:scale-105 border-[#fa9764]/30",
  },
  {
    id: 3,
    src: "/images/galerie/10.jpg",
    depth: "mid",
    aspect: "aspect-[2/3]",
    sizeClass: "col-span-1 md:col-span-3",
    offsetClass: "z-20 md:mt-8",
  },
  {
    id: 4,
    src: "/images/galerie/53.jpg",
    depth: "fg",
    aspect: "aspect-[4/3]",
    sizeClass: "col-span-1 md:col-span-6",
    offsetClass: "z-30 md:mt-16 md:-mr-10 shadow-2xl md:scale-110 border-[#fa9764]/40",
  },
  {
    id: 5,
    src: "/images/galerie/26.jpg",
    depth: "bg",
    aspect: "aspect-[3/4]",
    sizeClass: "col-span-1 md:col-span-3",
    offsetClass: "z-10 md:-mt-10",
  },
  {
    id: 6,
    src: "/images/galerie/98.jpg",
    depth: "mid",
    aspect: "aspect-square",
    sizeClass: "col-span-1 md:col-span-3",
    offsetClass: "z-20 md:mt-6",
  },
  {
    id: 7,
    src: "/images/galerie/86.jpg",
    depth: "fg",
    aspect: "aspect-[2/3]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-30 md:-mt-16 md:-ml-6 shadow-2xl md:scale-105 border-[#fa9764]/30",
  },
  {
    id: 8,
    src: "/images/galerie/3.jpg",
    depth: "bg",
    aspect: "aspect-[4/5]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-10 md:mt-14",
  },
  {
    id: 9,
    src: "/images/galerie/89.jpg",
    depth: "mid",
    aspect: "aspect-[3/4]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-20 md:-mt-8",
  },
  {
    id: 10,
    src: "/images/galerie/78.jpg",
    depth: "fg",
    aspect: "aspect-square",
    sizeClass: "col-span-1 md:col-span-5",
    offsetClass: "z-30 md:mt-8 md:-mr-6 shadow-2xl md:scale-110 border-[#fa9764]/40",
  },
  {
    id: 11,
    src: "/images/galerie/0.jpg",
    depth: "bg",
    aspect: "aspect-[2/3]",
    sizeClass: "col-span-1 md:col-span-3",
    offsetClass: "z-10 md:-mt-12",
  },
  {
    id: 12,
    src: "/images/galerie/100.jpg",
    depth: "mid",
    aspect: "aspect-[4/3]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-20 md:mt-12",
  },
  {
    id: 13,
    src: "/images/galerie/66.jpg",
    depth: "fg",
    aspect: "aspect-[3/4]",
    sizeClass: "col-span-1 md:col-span-5",
    offsetClass: "z-30 md:-mt-14 md:-ml-8 shadow-2xl md:scale-105 border-[#fa9764]/30",
  },
  {
    id: 14,
    src: "/images/galerie/42.jpg",
    depth: "mid",
    aspect: "aspect-square",
    sizeClass: "col-span-1 md:col-span-3",
    offsetClass: "z-20 md:mt-4",
  },
  {
    id: 15,
    src: "/images/galerie/69.jpg",
    depth: "bg",
    aspect: "aspect-[2/3]",
    sizeClass: "col-span-1 md:col-span-4",
    offsetClass: "z-10 md:-mt-6",
  },
];

export default function HomeGalleryParallax() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (!sectionRef.current) return;

      const items = sectionRef.current.querySelectorAll<HTMLElement>("[data-parallax]");

      items.forEach((item) => {
        const depth = item.getAttribute("data-depth");
        let yMove = 60;

        if (depth === "fg") {
          yMove = 120; // Foreground
        } else if (depth === "mid") {
          yMove = 60; // Midground
        } else {
          yMove = 20; // Background
        }

        gsap.fromTo(
          item,
          { y: yMove },
          {
            y: -yMove,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-32 px-6 sm:px-16 mx-auto z-10 overflow-hidden">
      <div className="flex flex-col items-center mb-12 sm:mb-32 text-center">
        <span className="font-serif italic text-sm tracking-widest text-[#f0e4d1] mb-2 lowercase">
          portfolio
        </span>
        <h2 className="text-5xl md:text-[7rem] font-normal uppercase tracking-wider text-[#fa9764]">
          Galerie de Créations
        </h2>
      </div>

      {/* Overlapping Asymmetric Parallax Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center mx-auto py-10">
        {ITEMS.map((item, index) => (
          <div
            key={item.id}
            data-parallax
            data-depth={item.depth}
            className={`${item.sizeClass} ${item.offsetClass} ${index >= 5 ? "hidden md:block" : ""} will-change-transform transform-gpu`}
          >
            <div className={`relative w-full ${item.aspect} overflow-hidden rounded-sm bg-[#0d0d0d]`}>
              <Image
                src={item.src}
                alt={`Création artistique maquillage et coiffure Madame Merlin Toulouse ${item.id}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Explorer Button */}
      <div className="flex justify-center mt-28 z-40 relative">
        <Link
          href="/galerie"
          className="px-10 py-4 border border-[#fa9764] text-[#fa9764] hover:bg-[#fa9764] hover:text-black transition-all duration-300 text-sm uppercase tracking-widest rounded-full font-medium"
        >
          Explorer la galerie
        </Link>
      </div>
    </section>
  );
}
