"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import HomeGalleryParallax from "./components/HomeGalleryParallax";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import TestimonialsMarquee from "./components/TestimonialsMarquee";
import Footer from "./components/Footer";
import Link from "next/link";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (textRef.current && containerRef.current) {
        gsap.fromTo(
          textRef.current,
          { y: 60 },
          {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="relative min-h-screen w-full text-[#f0e4d1] block selection:bg-[#fa9764] selection:text-black">
      {/* Header Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[50vh] md:min-h-[85vh] flex flex-col items-center justify-center text-center px-4 z-10">
        <h1 className="text-7xl md:text-8xl lg:text-[14rem] font-normal tracking-wider text-primary uppercase leading-[0.9] select-none">
          MADAME <br />MERLIN
        </h1>

        <p className="font-italianno text-3xl sm:text-4xl md:text-5xl text-[#f0e4d1]/90 mt-12">
          Maquilleuse, Coiffeuse et Styliste artistique à Toulouse
        </p>
      </section>

      {/* Presentation Section */}
      <section
        ref={containerRef}
        className="w-full min-h-screen flex items-center justify-center px-8 sm:px-16 py-20 z-10 mx-auto"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center">
          <div
            ref={textRef}
            className="text-sm sm:text-lg leading-relaxed text-foreground font-sans will-change-transform transform-gpu"
          >
            Maquilleuse et coiffeuse professionnelle basée à Toulouse (Croix-Daurade),
            diplômée en lettres & arts, Madame Merlin conçoit chaque prestation comme une expérience artistique unique.
            Du maquillage naturel aux métamorphoses extravagantes et effets spéciaux (SFX), elle met sa créativité
            au service de la scène, du cinéma, de l’événementiel et du quotidien.
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-lg aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/images/madame-merlin.jpg"
                alt="Madame Merlin - Maquilleuse et Coiffeuse artistique à Toulouse"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 512px"
              />
            </div>
          </div>

          <div className="flex md:justify-end justify-start items-start">
            <a
              href="https://www.instagram.com/madame.merlin/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-[#f0e4d1]/20 hover:border-[#fa9764] text-[#f0e4d1]/80 hover:text-[#fa9764] transition-colors"
              aria-label="Instagram de Madame Merlin"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section with 3D Depth Parallax */}
      <HomeGalleryParallax />

      {/* Services Section with Horizontal Fan Scroll */}
      <ServicesSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Testimonials Section */}
      <section className="w-full py-24 mx-auto">
        <div className="flex flex-col items-center mb-12 text-center px-6">
          <span className="font-serif italic text-sm tracking-widest text-[#f0e4d1] mb-2 lowercase">
            avis & retours
          </span>
          <h2 className="text-5xl md:text-[7rem] font-normal uppercase tracking-wider text-[#fa9764]">
            Témoignages
          </h2>
        </div>

        <TestimonialsMarquee />
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative w-full bg-black overflow-hidden">
        <div className="w-full bg-primary/70 text-black py-28 sm:py-36 md:py-44 px-6 flex flex-col items-center justify-center text-center">
          <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-normal uppercase tracking-tight leading-[0.95] max-w-5xl mx-auto mb-10 sm:mb-12 select-none">
            Votre vision,<br />mon pinceau.
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-black text-[#f0e4d1] text-xs sm:text-sm uppercase tracking-widest font-sans hover:bg-black/85 hover:scale-105 transition-all"
          >
            Me contacter
          </Link>
        </div>
      </section>

      {/* Film End Credits Footer */}
      <Footer />
    </div>
  );
}
