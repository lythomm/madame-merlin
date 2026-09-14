"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Sparkles,
  Film,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Calendar,
  MapPin,
  MessageSquare,
} from "lucide-react";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = "madamemerlin3@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-[#f0e4d1] flex flex-col justify-between selection:bg-primary selection:text-black">
      <Navbar />

      <main className="flex-1 px-6 sm:px-12 py-16 z-10 max-w-7xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h1 className="text-5xl sm:text-7xl font-normal uppercase tracking-wider text-primary mb-6">
            Contact
          </h1>
        </div>

        {/* 2 Choix : Particulier VS Professionnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* CARTE 1 : PARTICULIER */}
          <div className="p-8 sm:p-10 rounded-sm border border-[#f0e4d1]/15 bg-[#090909] flex flex-col justify-between space-y-8 hover:border-primary/50 transition-all duration-300">
            <div className="space-y-6">

              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f0e4d1]">
                  Particulier
                </h2>
                <p className="font-italianno text-2xl sm:text-3xl text-primary">
                  Coupe, coiffure & maquillage à l&apos;atelier
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#f0e4d1]/80 font-sans leading-relaxed">
                Les réservations de créneaux et le planning des disponibilités sont gérés
                exclusivement par <strong>message privé sur Instagram</strong>. Envoyez-moi un message
                pour bloquer votre séance !
              </p>

              <div className="pt-2 space-y-2 text-xs text-[#f0e4d1]/60 font-sans">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary/70 shrink-0" />
                  <span>Atelier à Toulouse (Croix-Daurade) & cours à Flourens</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary/70 shrink-0" />
                  <span>Planning des événements mis à jour chaque début de mois</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#f0e4d1]/10">
              <a
                href="https://www.instagram.com/madame.merlin/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all duration-200 cursor-pointer shadow-[0_0_20px_rgba(250,151,100,0.2)]"
              >
                <InstagramIcon className="w-4 h-4" />
                Prendre RDV sur Instagram
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* CARTE 2 : PROFESSIONNEL */}
          <div className="p-8 sm:p-10 rounded-sm border border-[#f0e4d1]/15 bg-[#090909] flex flex-col justify-between space-y-8 hover:border-primary/50 transition-all duration-300">
            <div className="space-y-6">

              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl text-[#f0e4d1]">
                  Professionnel
                </h2>
                <p className="font-italianno text-2xl sm:text-3xl text-primary">
                  Tournages, clips, effets spéciaux (SFX) & shootings
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#f0e4d1]/80 font-sans leading-relaxed">
                Vous préparez une production audiovisuelle, un clip musical, une fiction ou un événement
                artistique ? Contactez-moi par email en précisant vos dates, lieu et besoins techniques
                (SFX, prothèses, maquillage, coiffure).
              </p>

              <div className="pt-2 space-y-2 text-xs text-[#f0e4d1]/60 font-sans">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary/70 shrink-0" />
                  <span>Adresse : {email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary/70 shrink-0" />
                  <span>Devis personnalisé sous quelques jours ouvrés</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#f0e4d1]/10">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-black font-semibold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all duration-200 cursor-pointer shadow-[0_0_20px_rgba(250,151,100,0.2)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" />
                    Email copié dans le presse-papier !
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copier l&apos;adresse email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
