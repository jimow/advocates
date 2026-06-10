/* Practice areas — each has an SEO slug, image, and rich content for ranking */
export const PRACTICE_AREAS = [
  {
    slug: "litigation-dispute-resolution",
    icon: "⚖",
    name: "Litigation & Dispute Resolution",
    image: "/images/dispute-resolution.jpg",
    short: "Strategic representation before all courts and tribunals, plus arbitration and mediation.",
    intro:
      "Our litigation and dispute resolution advocates represent individuals, businesses, and institutions in civil, commercial, and constitutional disputes before Kenya's superior and subordinate courts, as well as in arbitration and mediation.",
    services: [
      "Civil and commercial litigation",
      "Commercial arbitration and mediation",
      "Judicial review and constitutional petitions",
      "Debt recovery and enforcement of judgments",
      "Injunctions and urgent applications",
    ],
    keywords: ["litigation lawyers Kenya", "dispute resolution advocates Nairobi", "commercial arbitration Kenya"],
  },
  {
    slug: "corporate-commercial-law",
    icon: "🏢",
    name: "Corporate & Commercial Law",
    image: "/images/corporate.jpg",
    short: "Company formation, governance, contracts, M&A, and regulatory compliance.",
    intro:
      "We help businesses incorporate, structure, grow, and stay compliant — from start-ups to established enterprises — with practical corporate and commercial legal advice.",
    services: [
      "Company incorporation and registration",
      "Corporate governance and compliance",
      "Mergers, acquisitions, and joint ventures",
      "Commercial contracts and shareholder agreements",
      "Regulatory and licensing advice",
    ],
    keywords: ["corporate lawyers Kenya", "commercial law firm Nairobi", "company registration advocates Kenya"],
  },
  {
    slug: "conveyancing-property-law",
    icon: "🏠",
    name: "Conveyancing & Property Law",
    image: "/images/conveyancing.jpg",
    short: "Sales, transfers, charges, leases, and land due diligence.",
    intro:
      "Our conveyancing team handles property transactions end to end, protecting your investment with thorough title due diligence and meticulous documentation.",
    services: [
      "Sale and purchase of land and property",
      "Transfers, charges, and discharges",
      "Leases and tenancy agreements",
      "Title due diligence and official searches",
      "Sub-divisions and Land Control Board consents",
    ],
    keywords: ["conveyancing lawyers Kenya", "property advocates Nairobi", "land transfer lawyer Kenya"],
  },
  {
    slug: "banking-finance-law",
    icon: "🏦",
    name: "Banking & Finance Law",
    image: "/images/banking.jpg",
    short: "Facility and security documentation, lending, and financial regulation.",
    intro:
      "We advise lenders and borrowers on facility agreements, security, syndicated lending, debt recovery, and compliance with Kenya's financial sector regulation.",
    services: [
      "Facility and loan agreements",
      "Security creation and perfection",
      "Syndicated and project finance",
      "Debt recovery and realisation of security",
      "Financial services regulatory compliance",
    ],
    keywords: ["banking lawyers Kenya", "finance law firm Nairobi", "loan security advocates Kenya"],
  },
  {
    slug: "employment-labour-law",
    icon: "💼",
    name: "Employment & Labour Law",
    image: "/images/employment.jpg",
    short: "Contracts, policies, disputes, and compliance under the Employment Act.",
    intro:
      "We advise employers and employees on contracts, HR policies, terminations, and represent parties in employment and labour relations disputes.",
    services: [
      "Employment contracts and HR policies",
      "Terminations, redundancies, and disciplinary processes",
      "Employment and labour disputes",
      "Workplace compliance audits",
      "Representation before the Employment & Labour Relations Court",
    ],
    keywords: ["employment lawyers Kenya", "labour law advocates Nairobi", "wrongful dismissal lawyer Kenya"],
  },
  {
    slug: "family-law-succession",
    icon: "👪",
    name: "Family Law & Succession",
    image: "/images/family.jpg",
    short: "Marriage, divorce, custody, wills, probate, and estate administration.",
    intro:
      "We handle sensitive family and succession matters with discretion — from matrimonial disputes and children's matters to wills, probate, and estate administration.",
    services: [
      "Divorce and matrimonial property",
      "Child custody and maintenance",
      "Drafting of wills",
      "Probate and letters of administration",
      "Estate administration and succession disputes",
    ],
    keywords: ["family lawyers Kenya", "divorce advocates Nairobi", "succession and probate lawyer Kenya"],
  },
  {
    slug: "intellectual-property-law",
    icon: "💡",
    name: "Intellectual Property (IP) Law",
    image: "/images/ip.jpg",
    short: "Trademarks, copyright, patents, and IP enforcement.",
    intro:
      "We protect your intellectual assets through registration, licensing, and enforcement of trademarks, copyright, and patents in Kenya.",
    services: [
      "Trademark search and registration",
      "Copyright protection and licensing",
      "Patents and industrial designs",
      "IP licensing and assignment agreements",
      "Enforcement against infringement and counterfeiting",
    ],
    keywords: ["intellectual property lawyers Kenya", "trademark registration advocates Nairobi", "IP law firm Kenya"],
  },
  {
    slug: "tax-law",
    icon: "📊",
    name: "Tax Law",
    image: "/images/tax.jpg",
    short: "Tax planning, compliance, and dispute resolution with the KRA.",
    intro:
      "We advise on tax structuring and compliance and represent clients in tax disputes before the Tax Appeals Tribunal and the Kenya Revenue Authority.",
    services: [
      "Tax planning and structuring",
      "Tax compliance advisory",
      "Objections and appeals",
      "Representation before the Tax Appeals Tribunal",
      "KRA dispute resolution",
    ],
    keywords: ["tax lawyers Kenya", "tax dispute advocates Nairobi", "KRA appeal lawyer Kenya"],
  },
  {
    slug: "constitutional-human-rights-law",
    icon: "🕊",
    name: "Constitutional & Human Rights Law",
    image: "/images/human-rights.jpg",
    short: "Public interest litigation and protection of fundamental rights.",
    intro:
      "We advance the rule of law through constitutional petitions, judicial review, and the enforcement of fundamental rights and freedoms.",
    services: [
      "Constitutional petitions",
      "Enforcement of fundamental rights and freedoms",
      "Judicial review of administrative action",
      "Public interest litigation",
      "Governance and accountability matters",
    ],
    keywords: ["constitutional lawyers Kenya", "human rights advocates Nairobi", "public interest litigation Kenya"],
  },
  {
    slug: "immigration-law",
    icon: "🌍",
    name: "Immigration Law",
    image: "/images/immigration.jpg",
    short: "Work permits, passes, citizenship, and immigration compliance.",
    intro:
      "We assist individuals and corporates with work permits, passes, permanent residence, citizenship, and immigration compliance in Kenya.",
    services: [
      "Work permits and special passes",
      "Dependant passes and permanent residence",
      "Citizenship applications",
      "Corporate immigration compliance",
      "Appeals and immigration disputes",
    ],
    keywords: ["immigration lawyers Kenya", "work permit advocates Nairobi", "Kenya citizenship lawyer"],
  },
  {
    slug: "public-procurement-administrative-law",
    icon: "📑",
    name: "Public Procurement & Administrative Law",
    image: "/images/procurement.jpg",
    short: "Tendering, procurement review, and administrative action challenges.",
    intro:
      "We guide clients through public procurement processes and represent them before the Public Procurement Administrative Review Board and in judicial review.",
    services: [
      "Tender and procurement advisory",
      "Bid preparation and review",
      "Procurement Administrative Review Board representation",
      "Judicial review of procurement decisions",
      "Administrative law disputes",
    ],
    keywords: ["procurement lawyers Kenya", "tender dispute advocates Nairobi", "administrative law Kenya"],
  },
];

export function getPracticeArea(slug) {
  return PRACTICE_AREAS.find((p) => p.slug === slug);
}
