import { SITE } from "./config";

/* Build Next.js Metadata for a page */
export function pageMeta({ title, description, path = "/", image, type = "website", keywords }) {
  const url = SITE.url + path;
  // metadata.title stays bare — the root layout's title template appends "| ADK Advocates".
  // openGraph/twitter need the full title because templates don't apply to them.
  const fullTitle = title ? `${title} | ${SITE.shortName}` : `${SITE.name} | ${SITE.tagline}`;
  const desc = description || SITE.description;
  return {
    title: title || `${SITE.name} | ${SITE.tagline}`,
    description: desc,
    keywords: keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      locale: "en_KE",
      type,
      // When `image` is omitted, Next.js falls back to the file-based opengraph-image.
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: SITE.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/* ---------------- JSON-LD structured data ---------------- */
export function legalServiceJsonLd(firm) {
  const name = firm?.name || SITE.name;
  const email = firm?.email || SITE.email;
  const phone = (firm?.phones && firm.phones[0]) || SITE.phones[0];
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": SITE.url + "/#organization",
    name,
    alternateName: SITE.shortName,
    description: SITE.description,
    url: SITE.url,
    email,
    telephone: phone,
    image: SITE.url + "/opengraph-image",
    logo: SITE.url + "/opengraph-image",
    priceRange: "$$",
    areaServed: { "@type": "Country", name: "Kenya" },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHours: SITE.hours,
    sameAs: Object.values(SITE.social).filter(Boolean),
    founder: { "@type": "Person", name: SITE.founder },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": SITE.url + "/#organization" },
    inLanguage: "en-KE",
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: SITE.url + it.path,
    })),
  };
}

export function articleJsonLd(item, { path, section }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.title,
    description: item.excerpt,
    datePublished: item.published_at,
    dateModified: item.updated_at || item.published_at,
    articleSection: section || item.category,
    author: { "@type": item.author ? "Person" : "Organization", name: item.author || SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: SITE.url + "/opengraph-image" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": SITE.url + path },
    image: SITE.url + "/opengraph-image",
  };
}

export function serviceJsonLd(area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: area.name,
    description: area.intro,
    provider: { "@id": SITE.url + "/#organization" },
    areaServed: { "@type": "Country", name: "Kenya" },
    url: SITE.url + "/practice-areas/" + area.slug,
  };
}

export function faqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function personJsonLd(p) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    worksFor: { "@id": SITE.url + "/#organization" },
    description: p.bio,
  };
}
