/* =============================================================
   Editable site content — section definitions + default values.
   Pages read from Supabase `site_content`; if a section has not
   been edited yet, these defaults are used automatically.
   ============================================================= */
import { SITE } from "./config";
import { PRACTICE_AREAS } from "./practice";

export const CONTENT_SECTIONS = [
  {
    key: "firm",
    label: "Firm Details",
    type: "object",
    fields: [
      { name: "name", label: "Firm name", type: "text" },
      { name: "email", label: "Email", type: "text" },
      { name: "phones", label: "Phone numbers (one per line)", type: "lines" },
      { name: "address", label: "Address", type: "text" },
      { name: "hoursDisplay", label: "Opening hours (display text)", type: "text" },
    ],
    default: {
      name: SITE.name,
      email: SITE.email,
      phones: SITE.phones,
      address: SITE.address.full,
      hoursDisplay: "Monday – Friday, 8:00am – 5:00pm",
    },
  },
  {
    key: "home_hero",
    label: "Home — Hero",
    type: "object",
    fields: [
      { name: "eyebrow", label: "Eyebrow (small label)", type: "text" },
      { name: "title", label: "Headline (line 1)", type: "text" },
      { name: "titleAccent", label: "Headline (gold line 2)", type: "text" },
      { name: "paragraph", label: "Intro paragraph", type: "textarea" },
      { name: "stats", label: "Stats", type: "repeater", item: [
        { name: "value", label: "Value", type: "text" },
        { name: "label", label: "Label", type: "text" },
      ] },
      { name: "cardTitle", label: "Side card title", type: "text" },
      { name: "cardItems", label: "Side card bullet points (one per line)", type: "lines" },
    ],
    default: {
      eyebrow: "Advocates · Commissioners for Oaths",
      title: "Exceptional Counsel,",
      titleAccent: "Measurable Results.",
      paragraph: `${SITE.name} is a progressive, client-focused law firm in Nairobi, delivering legal services grounded in expertise, integrity, and practical insight across Kenya.`,
      stats: [
        { value: "11+", label: "Practice Areas" },
        { value: "100%", label: "Client-Focused" },
        { value: "Kenya", label: "Wide Reach" },
      ],
      cardTitle: "Why Clients Choose Us",
      cardItems: [
        "Tailored legal strategies that maximise value",
        "Clear, pragmatic and effective advice",
        "Specialised advocates across every practice area",
        "Meticulous attention to detail",
        "Lasting relationships built on trust",
      ],
    },
  },
  {
    key: "home_about",
    label: "Home — About Section",
    type: "object",
    fields: [
      { name: "eyebrow", label: "Eyebrow", type: "text" },
      { name: "heading", label: "Heading", type: "text" },
      { name: "lead", label: "Lead paragraph", type: "textarea" },
      { name: "paragraph", label: "Body paragraph", type: "textarea" },
      { name: "values", label: "Value points", type: "repeater", item: [
        { name: "icon", label: "Icon (emoji)", type: "text" },
        { name: "title", label: "Title", type: "text" },
        { name: "text", label: "Text", type: "textarea" },
      ] },
    ],
    default: {
      eyebrow: "About the Firm",
      heading: "A Trusted Legal Partner Built on Integrity",
      lead: "We combine deep experience with state-of-the-art solutions to meet the evolving needs of individuals, businesses, and institutions across Kenya.",
      paragraph: "Our practice is anchored in understanding each client's objectives and challenges, and providing tailored legal strategies that maximise value and achieve measurable results. We pride ourselves on offering clear, pragmatic, and effective legal advice.",
      values: [
        { icon: "⚖", title: "Expertise & Integrity", text: "Highly skilled, specialised advocates supported by dedicated professional staff." },
        { icon: "🤝", title: "Lasting Relationships", text: "We don't just provide legal services — we build relationships founded on trust and results." },
      ],
    },
  },
  {
    key: "home_faq",
    label: "Home — FAQ",
    type: "array",
    item: [
      { name: "q", label: "Question", type: "text" },
      { name: "a", label: "Answer", type: "textarea" },
    ],
    default: [
      { q: "Where is Adan Kulow & Associates Advocates located?", a: "We are a law firm based in Nairobi, Kenya, serving individual, business, and institutional clients across the country." },
      { q: "What areas of law does the firm practise?", a: "We offer comprehensive legal services across litigation and dispute resolution, corporate and commercial law, conveyancing and property law, banking and finance, employment, family law and succession, intellectual property, tax, constitutional and human rights, immigration, and public procurement law." },
      { q: "How do I book a consultation?", a: "You can book a consultation through our website's consultation page, or by calling +254 722 793 115. Tell us briefly about your matter and the area of law involved, and our team will arrange a convenient time." },
      { q: "Does the firm handle both individuals and businesses?", a: "Yes. We act for individuals, businesses, and institutions, tailoring our legal strategies to each client's objectives." },
    ],
  },
  {
    key: "about_page",
    label: "About Page",
    type: "object",
    fields: [
      { name: "lead", label: "Lead paragraph", type: "textarea" },
      { name: "paragraphs", label: "Body paragraphs (one per line)", type: "lines" },
      { name: "principles", label: "Guiding principles", type: "repeater", item: [
        { name: "icon", label: "Icon (emoji)", type: "text" },
        { name: "title", label: "Title", type: "text" },
        { name: "text", label: "Text", type: "textarea" },
      ] },
    ],
    default: {
      lead: "Adan Kulow & Associates Advocates is a progressive, client-focused law firm committed to delivering exceptional legal services grounded in expertise, integrity, and practical insight.",
      paragraphs: [
        "Drawing inspiration from a rich tradition of legal excellence and modern, performance-driven practice, we combine deep experience with state-of-the-art solutions to meet the evolving needs of our clients. Our practice is anchored in understanding each client's objectives and challenges, and providing tailored legal strategies that maximise value and achieve measurable results.",
        "We pride ourselves on offering clear, pragmatic, and effective legal advice, carefully designed to address both immediate concerns and long-term goals. With a team of highly skilled and specialised advocates, supported by professional staff, we provide comprehensive legal services across a wide range of practice areas.",
        "Since our establishment, we have steadily grown into a trusted legal partner for individuals, businesses, and institutions. Our commitment to excellence, responsiveness, and client satisfaction has positioned us as a reliable and forward-thinking law firm within Kenya's dynamic legal landscape.",
      ],
      principles: [
        { icon: "🎯", title: "Client-Focused", text: "We start by understanding your objectives and challenges, then build legal strategies tailored to your goals." },
        { icon: "🛡", title: "Integrity", text: "Honest, transparent counsel and the highest standards of professional ethics in every engagement." },
        { icon: "💡", title: "Practical Insight", text: "Clear, pragmatic, and effective advice that addresses both immediate concerns and long-term goals." },
        { icon: "🤝", title: "Collaboration", text: "Every client benefits from our collective expertise and meticulous attention to detail." },
        { icon: "⚖", title: "Excellence", text: "A relentless commitment to quality, responsiveness, and measurable results." },
        { icon: "🌱", title: "Forward-Thinking", text: "Modern, performance-driven practice powered by state-of-the-art solutions." },
      ],
    },
  },
  {
    key: "team",
    label: "Team Members",
    type: "array",
    item: [
      { name: "initials", label: "Initials (e.g. AK)", type: "text" },
      { name: "name", label: "Full name", type: "text" },
      { name: "role", label: "Role / title", type: "text" },
      { name: "bio", label: "Biography", type: "textarea" },
      { name: "tags", label: "Specialisation tags (one per line)", type: "lines" },
    ],
    default: [
      { initials: "AK", name: "Adan Kulow Maalim", role: "Founding Partner", bio: "As founding partner, Adan leads the firm's strategic direction and its litigation and corporate practice, bringing deep experience and an unwavering commitment to client success.", tags: ["Litigation", "Corporate", "Strategy"] },
      { initials: "AT", name: "Abdiqafar Ali Teno", role: "Firm Manager", bio: "Abdiqafar oversees the firm's operations, client service, and administration, ensuring every matter is handled with efficiency, professionalism, and meticulous attention to detail.", tags: ["Operations", "Client Service", "Administration"] },
    ],
  },
  {
    key: "practice_areas",
    label: "Practice Areas (text)",
    type: "array",
    item: [
      { name: "slug", label: "Slug (do not change)", type: "text", readOnly: true },
      { name: "name", label: "Name", type: "text" },
      { name: "short", label: "Short description", type: "textarea" },
      { name: "intro", label: "Intro paragraph", type: "textarea" },
      { name: "services", label: "Services (one per line)", type: "lines" },
    ],
    default: PRACTICE_AREAS.map((p) => ({
      slug: p.slug, name: p.name, short: p.short, intro: p.intro, services: p.services,
    })),
  },
];

export function sectionDef(key) {
  return CONTENT_SECTIONS.find((s) => s.key === key);
}

export function defaultContent(key) {
  const s = sectionDef(key);
  return s ? s.default : null;
}
