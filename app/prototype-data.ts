// PROTOTYPE DATA — Shared real content & curated images for comparing the 3 landing pages

export interface PrototypeTicket {
  code: string;
  title: string;
  subtitle: string;
  price: string;
  badge: string;
}

export interface PrototypeGalleryCard {
  id: string;
  src: string;
  title: string;
  tag: string;
  category: "coupes" | "cirque" | "stand" | "scene";
}

export interface PrototypeProject {
  title: string;
  client: string;
  role: string;
  year: string;
  url: string;
}

export interface PrototypeTestimonial {
  quote: string;
  author: string;
  vibe: string;
}

export const NAV_ITEMS = [
  { href: "/apropos", label: "À propos" },
  { href: "/galerie", label: "Galerie" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/madame.merlin/";
export const CONTACT_EMAIL = "madamemerlin3@gmail.com";

export const STAND_HIGHLIGHTS = [
  "Sans rendez-vous : passe quand tu veux entre ami·es",
  "Coupe express & coiffant à tarif doux (25 €)",
  "Ambiance festive, marchés créateurs, concerts & festivals",
  "Maquillage paillettes, face painting & coiffures flash",
  "Planning des sorties épinglé chaque début de mois sur Instagram",
];

export const ATELIER_HIGHLIGHTS = [
  "Sur rendez-vous à Croix-Daurade (Toulouse) — environ 45 min rien que pour toi",
  "Coupes punk, mullets, shags, courtes ou graphiques — tarifs 100 % non-genrés (35 €)",
  "Lieu calme, bienveillant et safe pour oser changer de tête",
  "Barbe au coupe-choux (12 €), soins, couleurs & transformations",
  "Échange de prestations & troc possibles (Troc & Air sous contrat)",
];

export const TICKETS_TARIFS: PrototypeTicket[] = [
  {
    code: "N° 01",
    title: "Coupe sur le Stand",
    subtitle: "En festival ou événement — Sans RDV, coupe & coiffant express sous le parasol",
    price: "25 €",
    badge: "Stand Cirque",
  },
  {
    code: "N° 02",
    title: "Coupe à l'Atelier",
    subtitle: "À Croix-Daurade — Coupe punk, alternative ou classique, séchage & coiffant (non-genré)",
    price: "35 €",
    badge: "Populaire",
  },
  {
    code: "N° 03",
    title: "Coiffure Créative",
    subtitle: "Tresses, volumes, chignons structurés, cornes ou accessoires de scène",
    price: "50 – 90 €",
    badge: "Coiffure",
  },
  {
    code: "N° 04",
    title: "Maquillage Artistique",
    subtitle: "Graphique, cabaret, drag, paillettes, clownesque ou bellypainting",
    price: "90 – 120 €",
    badge: "Création",
  },
  {
    code: "N° 05",
    title: "Effets Spéciaux (SFX)",
    subtitle: "Latex, prothèses, faux sang, poilage & métamorphoses pour clips et cinéma",
    price: "100 – 150 €",
    badge: "Cinéma & Clips",
  },
  {
    code: "N° 06",
    title: "Cours de Maquillage",
    subtitle: "À Flourens (1h30 à 2h) — Beauté débutant ou Artistique niv. 1 & 2, solo ou entre ami·es",
    price: "70 – 100 €",
    badge: "Cours",
  },
];

export const CURATED_GALLERY: PrototypeGalleryCard[] = [
  {
    id: "01",
    src: "/images/galerie/89.jpg",
    title: "Cabaret Tartan & Fraise Pierrot",
    tag: "Cirque & Drag",
    category: "cirque",
  },
  {
    id: "02",
    src: "/images/galerie/102.jpg",
    title: "Damier, Étoiles & Cornes Punk",
    tag: "Coupe & Colo Punk",
    category: "coupes",
  },
  {
    id: "03",
    src: "/images/about/about-work-10.jpg",
    title: "Coupe en Plein Air sous le Parasol",
    tag: "Le Stand Nomade",
    category: "stand",
  },
  {
    id: "04",
    src: "/images/galerie/91.jpg",
    title: "Allô Monsieur Loyal ?",
    tag: "Pop & Pois",
    category: "cirque",
  },
  {
    id: "05",
    src: "/images/galerie/45.jpg",
    title: "Mèche Lilas & Étoile Strass",
    tag: "Coiffure Alt",
    category: "coupes",
  },
  {
    id: "06",
    src: "/images/galerie/53.jpg",
    title: "Éclat Citron & Fard Graphique",
    tag: "Shooting Pop",
    category: "scene",
  },
  {
    id: "07",
    src: "/images/about/about-work-11.jpg",
    title: "Le Landau Forain en Festival",
    tag: "Stand Cirque",
    category: "stand",
  },
  {
    id: "08",
    src: "/images/galerie/30.jpg",
    title: "Acrobaties & Masque Pierrot",
    tag: "Mime & Scène",
    category: "cirque",
  },
  {
    id: "09",
    src: "/images/galerie/97.jpg",
    title: "Sculpture Florale & Ceinture Cloutée",
    tag: "Coiffure Punk-Fée",
    category: "coupes",
  },
  {
    id: "10",
    src: "/images/galerie/75.jpg",
    title: "Couronne Fleurie & Paillettes",
    tag: "Fête & Mariage",
    category: "scene",
  },
];

export const FEATURED_PROJECTS: PrototypeProject[] = [
  {
    title: "POPPERS",
    client: "Thom Souyeur & Les Petits Grégory",
    role: "Maquillage Effets Spéciaux",
    year: "2025",
    url: "https://www.youtube.com/watch?v=GN-vEZfeGbs",
  },
  {
    title: "THE LIGHT SURROUNDS ME",
    client: "Care For Cosmos",
    role: "Maquillage Clip",
    year: "2025",
    url: "https://www.youtube.com/watch?v=x40p06LmZhE",
  },
  {
    title: "VIVE LA DISCO",
    client: "Access Crew",
    role: "Maquillage & Coiffure",
    year: "2024",
    url: "https://www.youtube.com/watch?v=oREV0SNkX2Q",
  },
  {
    title: "PARIS LA DÉFENSE ARENA",
    client: "Bigflo & Oli (France 2)",
    role: "Maquillage Scène",
    year: "2023",
    url: "https://www.youtube.com/watch?v=fvQGeKvl64Q",
  },
  {
    title: "ILLUSION MACABRE",
    client: "Matteo L'Hospital",
    role: "Maquillage SFX",
    year: "2023",
    url: "https://www.youtube.com/watch?v=XOqiSoDCZmc",
  },
  {
    title: "HOLY GHOST",
    client: "Wegferend",
    role: "Maquillage SFX / Clip",
    year: "2023",
    url: "https://www.youtube.com/watch?v=GhFnOTwXcMo",
  },
];

export const CURATED_TESTIMONIALS: PrototypeTestimonial[] = [
  {
    quote:
      "Sa passion pour ce qui est fun, coloré, artistique et sort du cadre donne des feux d’artifice qui font briller les yeux !",
    author: "Agnès S.",
    vibe: "Création & Couleurs",
  },
  {
    quote:
      "Un soleil aux multiples talents ! Un coup de ciseaux efficace cernant parfaitement ce qui colle à qui l'on est. Totale confiance côté créatif.",
    author: "Ixa J.",
    vibe: "Coupe sur-mesure",
  },
  {
    quote:
      "Toujours un régal de venir ici ! Coiffure méga stylée avant mon concert ce week-end !",
    author: "Gaspashow",
    vibe: "Look Scène",
  },
  {
    quote:
      "Tu es accueilli·e dans un lieu tout en douceur. Elle t'accompagne dans tes choix de coupes, couleurs, et t'aide à prendre confiance capillairement !",
    author: "Agathe F.",
    vibe: "Atelier Croix-Daurade",
  },
  {
    quote:
      "Je viens de Paris exprès pour me faire coiffer et maquiller par Madame Merlin et je ne suis jamais déçue ! Allez-y les yeux fermés.",
    author: "Flavie M.",
    vibe: "Fidèle depuis Paris",
  },
  {
    quote:
      "Super coiffeuse à l'écoute qui offre des tarifs non genrés et sait s'adapter à tout le monde. Toujours un bonheur de discuter avec elle !",
    author: "Marie F.",
    vibe: "Tarifs non-genrés",
  },
];
