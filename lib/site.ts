export interface PricingTier {
  id: string;
  name: string;
  tag: string;
  summary: string;
  included: string[];
  preselectServices: string[];
  featured?: boolean;
}

export const SITE_CONFIG = {
  name: "Techforge Digital",
  categoryLine: "Software House • Digital Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://techforgedigital.com",
  description:
    "Full-service digital agency and software house building corporate websites, e-commerce platforms, brand systems, and growth marketing.",

  // TODO: Replace with verified contact details before launch
  contact: {
    phoneDisplay: "+92 XXX XXXXXXX", // TODO: replace with verified phone number
    phoneHref: "tel:+920000000000", // TODO: replace with E.164 tel link
    email: "hello@techforgedigital.com", // TODO: verify inbox email
    linkedinUrl: "#", // TODO: replace with LinkedIn URL
    facebookUrl: "#", // TODO: replace with Facebook URL
  },

  // TODO: Replace with official company profile PDF in /public
  companyPortfolioPdf: "/techforge-company-portfolio-placeholder.pdf",

  navLinks: [
    { number: "01", label: "Services", href: "/#services" },
    { number: "02", label: "Portfolio", href: "/portfolio" },
    { number: "03", label: "Plans", href: "/#pricing" },
    { number: "04", label: "FAQ", href: "/#faq" },
    { number: "05", label: "Contact", href: "/#contact" },
  ],

  pricingTiers: [
    {
      id: "brand",
      name: "Brand",
      tag: "Identity & Print",
      summary:
        "Logo concepts, corporate stationery, and company profile design for a cohesive visual presence.",
      included: [
        "3 logo concepts & vector source files",
        "Stationery: cards, letterheads & envelopes",
        "10–12 page company profile PDF",
      ],
      preselectServices: ["logo-design", "branding-suite", "company-profile"],
    },
    {
      id: "web",
      name: "Web",
      tag: "Platforms & E-Commerce",
      summary:
        "Fast, SEO-ready corporate sites and custom online stores built on Next.js and React.",
      included: [
        "5–7 page corporate site or custom store",
        "Admin dashboard, cart & payment gateways",
        "Technical SEO & 1 month launch support",
      ],
      preselectServices: ["corporate-web", "e-commerce-web"],
      featured: true,
    },
    {
      id: "growth",
      name: "Growth",
      tag: "Social & Paid Ads",
      summary:
        "Ongoing organic content, creative reels, and targeted ad campaigns with clear monthly reporting.",
      included: [
        "Starter or Growth campaign cadence",
        "Content scheduling & caption research",
        "Ad campaign management & insights",
      ],
      preselectServices: ["social-media-marketing"],
    },
  ] satisfies PricingTier[],
} as const;
