export default function JsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://madamemerlin.fr";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["BeautySalon", "HairSalon", "ProfessionalService"],
        "@id": `${baseUrl}/#localbusiness`,
        "name": "Madame Merlin",
        "alternateName": [
          "Madame Merlin Toulouse",
          "Madame Merlin Maquillage & Coiffure",
          "Madame Merlin Makeup Artist"
        ],
        "image": `${baseUrl}/images/madame-merlin.jpg`,
        "url": baseUrl,
        "email": "madamemerlin3@gmail.com",
        "priceRange": "€€",
        "description":
          "Maquilleuse professionnelle, coiffeuse diplômée et styliste SFX basée à Toulouse (Croix-Daurade). Prestations cinéma, tournages, clips, coiffure non-genrée et cours de maquillage à Flourens.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Croix-Daurade",
          "addressLocality": "Toulouse",
          "postalCode": "31200",
          "addressRegion": "Occitanie",
          "addressCountry": "FR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 43.6333,
          "longitude": 1.4667
        },
        "areaServed": [
          { "@type": "City", "name": "Toulouse" },
          { "@type": "City", "name": "Flourens" },
          { "@type": "AdministrativeArea", "name": "Haute-Garonne" },
          { "@type": "AdministrativeArea", "name": "Occitanie" }
        ],
        "sameAs": [
          "https://www.instagram.com/madame.merlin/"
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Prestations & Tarifs",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Coupe de cheveux non genrée en atelier",
                "description": "Coupe et séchage / coiffant à l'atelier de Toulouse Croix-Daurade."
              },
              "price": "35",
              "priceCurrency": "EUR"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Coupe de cheveux en événement",
                "description": "Coupe et coiffant lors d'événements et festivals."
              },
              "price": "25",
              "priceCurrency": "EUR"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Maquillage Beauté",
                "description": "Mise en beauté teint, yeux et lèvres pour shooting ou événement."
              },
              "price": "70",
              "priceCurrency": "EUR"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Maquillage Effets Spéciaux (SFX)",
                "description": "Latex, prothèses, fausses blessures, fatigue pour cinéma et clips."
              },
              "price": "100",
              "priceCurrency": "EUR"
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Cours de maquillage",
                "description": "Cours particuliers ou en petit groupe au domicile à Flourens."
              },
              "price": "90",
              "priceCurrency": "EUR"
            }
          ]
        }
      },
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        "name": "Madame Merlin",
        "jobTitle": "Maquilleuse, Coiffeuse et Styliste artistique",
        "worksFor": {
          "@id": `${baseUrl}/#localbusiness`
        },
        "sameAs": "https://www.instagram.com/madame.merlin/"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
