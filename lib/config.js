/* Central firm + site configuration */
export const SITE = {
  name: "Adan Kulow & Associates Advocates",
  shortName: "ADK Advocates",
  legalName: "Adan Kulow & Associates Advocates",
  tagline: "Exceptional Counsel, Measurable Results",
  description:
    "Adan Kulow & Associates Advocates is a leading, client-focused law firm in Nairobi, Kenya, offering expert legal services in litigation, corporate & commercial law, conveyancing, banking & finance, employment, family law, tax, and dispute resolution.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.adkadvocates.co.ke").replace(/\/$/, ""),
  email: "info@adkadvocates.co.ke",
  phones: ["+254 722 793 115", "+254 722 698 676"],
  address: {
    locality: "Nairobi",
    region: "Nairobi County",
    country: "KE",
    countryName: "Kenya",
    full: "Nairobi, Kenya",
  },
  geo: { lat: -1.286389, lng: 36.817223 }, // Nairobi CBD (update to exact office)
  hours: "Mo-Fr 08:00-17:00",
  founder: "Adan Kulow Maalim",
  social: {
    // Add real profiles to strengthen SEO / knowledge graph
    facebook: "",
    linkedin: "",
    twitter: "",
    instagram: "",
  },
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/team", label: "Our Team" },
  { href: "/news", label: "News" },
  { href: "/articles", label: "Articles" },
  { href: "/documents", label: "Documents" },
  { href: "/contact", label: "Contact" },
];
