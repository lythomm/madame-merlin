"use client";

interface ProjectItem {
  title: string;
  client: string;
  role: string;
  year: string;
  url: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "POPPERS",
    client: "THOM SOUYEUR ET LES PETITS GRÉGORY",
    role: "MAQUILLAGE EFFETS SPÉCIAUX",
    year: "2025",
    url: "https://www.youtube.com/watch?v=GN-vEZfeGbs",
  },
  {
    title: "THE LIGHT SURROUNDS ME",
    client: "CARE FOR COSMOS",
    role: "MAQUILLAGE CLIP",
    year: "2025",
    url: "https://www.youtube.com/watch?v=x40p06LmZhE",
  },
  {
    title: "VIVE LA DISCO",
    client: "ACCESS CREW",
    role: "MAQUILLAGE & COIFFURE",
    year: "2024",
    url: "https://www.youtube.com/watch?v=oREV0SNkX2Q",
  },
  {
    title: "ON COMPTE EN BANQUE (EP. 2)",
    client: "CRÉDIT MUTUEL",
    role: "MAQUILLAGE TOURNAGE",
    year: "2024",
    url: "https://www.youtube.com/watch?v=ob6t3_KFOOA",
  },
  {
    title: "CONCERT PARIS LA DÉFENSE ARENA",
    client: "BIGFLO ET OLI (FRANCE 2)",
    role: "MAQUILLAGE SCÈNE",
    year: "2023",
    url: "https://www.youtube.com/watch?v=fvQGeKvl64Q",
  },
  {
    title: "JACK KNIGHT",
    client: "NOVEMBRE (SOURCE ATONE RECORDS)",
    role: "MAQUILLAGE CLIP",
    year: "2023",
    url: "https://www.youtube.com/watch?v=gT8Yn_2pZ84",
  },
  {
    title: "HOLY GHOST",
    client: "WEGFEREND (ARS LONGA VITA BREVIS)",
    role: "MAQUILLAGE SFX / CLIP",
    year: "2023",
    url: "https://www.youtube.com/watch?v=GhFnOTwXcMo",
  },
  {
    title: "ILLUSION MACABRE",
    client: "MATTEO L'HOSPITAL",
    role: "MAQUILLAGE EFFETS SPÉCIAUX",
    year: "2023",
    url: "https://www.youtube.com/watch?v=XOqiSoDCZmc",
  },
  {
    title: "TA SCHNECK",
    client: "AURORE CHEVALIER",
    role: "MAQUILLAGE & COIFFURE",
    year: "2022",
    url: "https://www.youtube.com/watch?v=iHJijU2j7-Q",
  },
  {
    title: "PETIT CHAPEAU DE PAILLE",
    client: "ALEX MCFLY",
    role: "MAQUILLAGE & COIFFURE",
    year: "2022",
    url: "https://www.youtube.com/watch?v=RcQN0a4yUyQ",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projets" className="w-full py-24 px-6 sm:px-16 mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-12 sm:mb-32 text-center">
        <span className="font-serif italic text-sm tracking-widest text-[#f0e4d1] mb-2 lowercase">
          filmographie & collaborations
        </span>
        <h2 className="text-5xl md:text-[7rem] font-normal uppercase leading-none text-primary">
          Mon travail<br></br> en action
        </h2>
      </div>

      {/* Table / List Container */}
      <div className="w-full max-w-6xl mx-auto">
        {/* Table Header - Desktop only */}
        <div className="hidden md:grid grid-cols-12 items-center pb-4 text-xs font-sans uppercase tracking-[0.2em] text-primary/70 border-b border-primary/20">
          <div className="col-span-5">[ TITRE ]</div>
          <div className="col-span-3">[ CLIENT ]</div>
          <div className="col-span-3">[ RÔLE ]</div>
          <div className="col-span-1 text-right">[ ANNÉE ]</div>
        </div>

        {/* Rows */}
        <div className="border-t border-primary/20 md:border-t-0">
          {PROJECTS.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 md:grid md:grid-cols-12 md:items-center py-5 sm:py-6 md:py-8 border-b border-primary/20 hover:bg-primary/[0.04] transition-colors cursor-pointer"
              title={`Ouvrir "${project.title}" sur YouTube`}
            >
              {/* Title & Mobile Year */}
              <div className="flex items-start justify-between gap-4 md:col-span-5 md:pr-4">
                <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-primary uppercase tracking-wide group-hover:text-primary/80 transition-colors leading-tight">
                  {project.title}
                </h3>
                <div className="md:hidden shrink-0 flex items-center gap-1.5 text-xs font-sans tracking-wider text-[#f0e4d1]/80 pt-0.5">
                  <span>{project.year}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-primary"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </div>

              {/* Client */}
              <div className="md:col-span-3 md:pr-4 text-xs sm:text-sm font-sans uppercase tracking-wider text-[#f0e4d1]/90">
                {project.client}
              </div>

              {/* Role */}
              <div className="md:col-span-3 md:pr-4 text-xs sm:text-sm font-sans uppercase tracking-wider text-primary/80 md:text-[#f0e4d1]/90">
                {project.role}
              </div>

              {/* Desktop Year */}
              <div className="hidden md:flex md:col-span-1 text-right text-xs sm:text-sm font-sans tracking-wider text-[#f0e4d1]/90 items-center justify-end gap-1.5">
                <span>{project.year}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
