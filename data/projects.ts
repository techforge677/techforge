export type ProjectCategory =
  | "Web"
  | "Branding"
  | "E-Commerce"
  | "Social"
  | "Web3";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  sectorLabel: string;
  summary: string;
  deliverables: string[];
  accentHex: string;
  aspect: "tall" | "wide" | "square";
  placeholder: true;
  image?: string;
}

// TODO: Replace illustrative concept studies below with real client case studies and screenshots in /public/projects/
export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-01",
    title: "B2B Corporate Web Architecture",
    category: "Web",
    year: "2026",
    sectorLabel: "Enterprise Software • Concept",
    summary:
      "Multi-page Next.js corporate presence featuring structured technical SEO, custom admin content tools, and sub-second page transitions.",
    deliverables: ["Next.js & React", "Admin Panel", "Technical SEO"],
    accentHex: "#0203E2",
    aspect: "tall",
    placeholder: true,
  },
  {
    id: "proj-02",
    title: "Corporate Identity & Print Suite",
    category: "Branding",
    year: "2026",
    sectorLabel: "Industrial Consulting • Concept",
    summary:
      "End-to-end visual identity spanning custom geometric monogram, visiting cards, letterheads, envelopes, and a 12-page company profile.",
    deliverables: ["3 Logo Concepts", "Print Stationery", "12p Profile PDF"],
    accentHex: "#D4FF24",
    aspect: "square",
    placeholder: true,
  },
  {
    id: "proj-03",
    title: "Direct-to-Consumer Storefront",
    category: "E-Commerce",
    year: "2026",
    sectorLabel: "Retail Commerce • Concept",
    summary:
      "Custom online store with category filtering, multi-gateway payment integration, live order dashboard, and Core Web Vitals optimization.",
    deliverables: ["Shopping Cart", "Payment Gateways", "Order Dashboard"],
    accentHex: "#0203E2",
    aspect: "wide",
    placeholder: true,
  },
  {
    id: "proj-04",
    title: "Omnichannel Social Growth Engine",
    category: "Social",
    year: "2025",
    sectorLabel: "Consumer Brand • Concept",
    summary:
      "Structured social media program combining short-form creative reels, caption research, paid ad sprints, and monthly attribution insights.",
    deliverables: ["Paid Social Ads", "Creative Reels", "Insights Reports"],
    accentHex: "#D4FF24",
    aspect: "square",
    placeholder: true,
  },
  {
    id: "proj-05",
    title: "Decentralized Protocol Interface",
    category: "Web3",
    year: "2026",
    sectorLabel: "Digital Infrastructure • Concept",
    summary:
      "Dark-mode Web3 product interface pairing wallet onboarding with real-time telemetry and modular UI design tokens.",
    deliverables: ["Web3 Interface", "Design Tokens", "Wallet Flow"],
    accentHex: "#0203E2",
    aspect: "tall",
    placeholder: true,
  },
  {
    id: "proj-06",
    title: "Client Operations Web Portal",
    category: "Web",
    year: "2025",
    sectorLabel: "Logistics Services • Concept",
    summary:
      "Hardened B2B operations portal built around OWASP security practices, role-based admin controls, and automated lead routing.",
    deliverables: ["React Portal", "API Integration", "Security Audit"],
    accentHex: "#0203E2",
    aspect: "square",
    placeholder: true,
  },
  {
    id: "proj-07",
    title: "Executive Brand & Deck System",
    category: "Branding",
    year: "2025",
    sectorLabel: "Advisory Group • Concept",
    summary:
      "Cohesive identity guidelines covering vector brand marks, corporate stamps, commercial stationery, and executive pitch decks.",
    deliverables: ["Vector Monogram", "Corporate Stamps", "Source Files"],
    accentHex: "#D4FF24",
    aspect: "wide",
    placeholder: true,
  },
  {
    id: "proj-08",
    title: "Headless Multi-Catalog Store",
    category: "E-Commerce",
    year: "2026",
    sectorLabel: "Specialty Goods • Concept",
    summary:
      "High-speed headless commerce architecture focused on mobile checkout ergonomics, category merchandising, and inventory sync.",
    deliverables: ["Categories Setup", "Checkout Flow", "Speed Audit"],
    accentHex: "#0203E2",
    aspect: "square",
    placeholder: true,
  },
  {
    id: "proj-09",
    title: "Product Launch Ad Campaign",
    category: "Social",
    year: "2026",
    sectorLabel: "SaaS Launch • Concept",
    summary:
      "Targeted launch campaign integrating scheduled content calendars, performance ad variants, and weekly engagement optimization.",
    deliverables: ["Content Scheduling", "Ad Creative", "Growth Tier"],
    accentHex: "#D4FF24",
    aspect: "tall",
    placeholder: true,
  },
  {
    id: "proj-10",
    title: "On-Chain Analytics Workspace",
    category: "Web3",
    year: "2025",
    sectorLabel: "Protocol Analytics • Concept",
    summary:
      "Responsive analytics workspace displaying live protocol liquidity, token metrics, and keyboard-accessible inspection tables.",
    deliverables: ["Protocol UI", "Live Telemetry", "UI System"],
    accentHex: "#0203E2",
    aspect: "wide",
    placeholder: true,
  },
];

export const PORTFOLIO_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Web",
  "Branding",
  "E-Commerce",
  "Social",
  "Web3",
];
