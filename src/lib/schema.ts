import { faqs, site } from "./site";

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": `${site.url}/#negocio`,
        name: site.name,
        alternateName: [site.brand, `${site.name} ${site.address.locality}`],
        url: site.url,
        image: `${site.url}/logo.png`,
        logo: `${site.url}/logo.png`,
        description: site.description,
        priceRange: "$$",
        currenciesAccepted: "ARS",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.geo.latitude,
          longitude: site.geo.longitude,
        },
        hasMap: site.maps.url,
        telephone: site.phone.tel,
        areaServed: [...site.areaServed],
        sameAs: [site.instagram.url, site.maps.url, site.whatsapp.url],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "es-AR",
        publisher: { "@id": `${site.url}/#negocio` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}
