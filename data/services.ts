export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: [string, string, string];
  deliverables: [string, string, string];
  previewAccent: string;
  previewSummary: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "logo-design",
    number: "01",
    title: "Logo Design",
    description:
      "3 custom logo concepts and brand logo design delivering modern, professional identity assets.",
    tags: ["Brand Marks", "Vector Assets", "Visual Concepts"],
    deliverables: ["Unlimited Revisions", "Source Files", "High Resolution"],
    previewAccent: "Identity Core",
    previewSummary: "Precision geometric marks engineered for crisp rendering from favicon to signage.",
  },
  {
    id: "branding-suite",
    number: "02",
    title: "Branding Suite",
    description:
      "Complete identity suite covering corporate stationery, custom envelopes and letterheads.",
    tags: ["Stationery Design", "Visiting Cards", "Corporate Stamps"],
    deliverables: ["Envelope Design", "Print Ready Files", "Modern Themes"],
    previewAccent: "Print & Collateral",
    previewSummary: "Cohesive physical and digital stationery ready for commercial offset printing.",
  },
  {
    id: "company-profile",
    number: "03",
    title: "Company Profile",
    description:
      "Professional company profile layouts presenting services, portfolio and vision.",
    tags: ["Page Presentation", "Corporate Layouts", "Brand-Themed Design"],
    deliverables: ["10-12 Pages Design", "High Quality PDF", "Source Files Included"],
    previewAccent: "Editorial Deck",
    previewSummary: "Structured multi-page company decks built to win enterprise pitches and tenders.",
  },
  {
    id: "corporate-web",
    number: "04",
    title: "Corporate Web",
    description:
      "Modern, secure, fully responsive corporate website that builds a professional business presence.",
    tags: ["Next.js & React", "SEO Optimization", "Contact Forms"],
    deliverables: ["Up to 5-7 Pages", "Admin Panel Access", "1 Month Support"],
    previewAccent: "Web Architecture",
    previewSummary: "Fast, search-ready web presence backed by clean admin workflows and security.",
  },
  {
    id: "e-commerce-web",
    number: "05",
    title: "E-Commerce Web",
    description:
      "Custom online store with product listings, checkout, payment gateway integration and an admin dashboard.",
    tags: ["Shopping Carts", "Checkout Integrations", "Order Dashboards"],
    deliverables: ["Categories Setup", "Payment Gateways", "Performance Audits"],
    previewAccent: "Storefront Engine",
    previewSummary: "Conversion-focused online retail built for frictionless checkout and inventory control.",
  },
  {
    id: "social-media-marketing",
    number: "06",
    title: "Social Media Marketing",
    description:
      "Organic content, ad campaign management, caption research and monthly performance insights.",
    tags: ["Ads Campaigns", "Content Scheduling", "Audience Engagement"],
    deliverables: ["Starter/Growth Tiers", "Creative Reels", "Insights Reports"],
    previewAccent: "Demand Engine",
    previewSummary: "Consistent audience growth and measurable paid social acquisition month over month.",
  },
];
