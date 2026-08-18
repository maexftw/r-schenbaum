/**
 * Schema.org JSON-LD Structured Data Generators for Elektrotechnik Rüschenbaum
 */

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface JobItem {
  title: string;
  description: string;
  employmentType?: string;
  datePosted?: string;
}

const SITE_URL = "https://elektrotechnik-rueschenbaum.de";

/**
 * Standard Electrician / LocalBusiness Schema for Meisterbetrieb Rüschenbaum
 */
export function getElectricianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": `${SITE_URL}/#electrician`,
    name: "Elektrotechnik Rüschenbaum",
    alternateName: "Elektrotechnik Rüschenbaum Meisterbetrieb",
    description: "Ihr Meisterbetrieb für Photovoltaik, Elektroinstallation, E-Mobilität, Smart Home und Zähleranlagen in Schwerte, Dortmund und Umgebung.",
    url: SITE_URL,
    telephone: "+4923048499",
    email: "info@elektro-rueschenbaum.de",
    image: `${SITE_URL}/logo.png`,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kreistr. 39",
      addressLocality: "Dortmund",
      postalCode: "44267",
      addressCountry: "DE",
      addressRegion: "Nordrhein-Westfalen"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.464,
      longitude: 7.514
    },
    areaServed: [
      { "@type": "City", name: "Schwerte" },
      { "@type": "City", name: "Dortmund" },
      { "@type": "City", name: "Holzwickede" },
      { "@type": "City", name: "Unna" },
      { "@type": "AdministrativeArea", name: "Ruhrgebiet" }
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "07:30",
        closes: "16:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday"],
        opens: "07:30",
        closes: "14:00"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Elektro- und Energiedienstleistungen",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wallbox & Ladeinfrastruktur" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photovoltaik & Stromspeicher" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Smart Home & Gebäudesteuerung" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Zähleranlagen & Modernisierung" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-Check & DGUV V3 Prüfung" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Alarmanlagen & Sicherheitstechnik" } }
      ]
    }
  };
}

/**
 * Service Schema for specific service pages
 */
export function getServiceSchema(title: string, description: string, serviceUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description: description,
    url: `${SITE_URL}${serviceUrl}`,
    provider: {
      "@type": "Electrician",
      name: "Elektrotechnik Rüschenbaum",
      url: SITE_URL,
      telephone: "+4923048499",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kreistr. 39",
        addressLocality: "Dortmund",
        postalCode: "44267",
        addressCountry: "DE"
      }
    },
    areaServed: [
      { "@type": "City", name: "Schwerte" },
      { "@type": "City", name: "Dortmund" }
    ]
  };
}

/**
 * FAQ Schema for rich search results (Google FAQ Accordion)
 */
export function getFaqSchema(faqs: FaqItem[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a
      }
    }))
  };
}

/**
 * Breadcrumb Schema for structured search listings
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`
    }))
  };
}

/**
 * Job Posting Schema for careers / apprenticeship pages
 */
export function getJobPostingSchema(job: JobItem) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.datePosted || "2025-01-01",
    employmentType: job.employmentType || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Elektrotechnik Rüschenbaum",
      sameAs: SITE_URL,
      logo: `${SITE_URL}/logo.png`
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kreistr. 39",
        addressLocality: "Dortmund",
        postalCode: "44267",
        addressCountry: "DE"
      }
    }
  };
}
