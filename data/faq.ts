export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What services do you cover?",
    answer:
      "We handle brand identity (logos, stationery, company profiles), custom Next.js corporate websites, full e-commerce stores with payment gateways, and ongoing social media marketing.",
  },
  {
    id: "faq-2",
    question: "How do quotes and timelines work?",
    answer:
      "Every project is scoped to your deliverables—no fixed public rate cards. Branding suites typically finish in 2–3 weeks, corporate sites in 3–5 weeks, and custom e-commerce builds in 5–8 weeks.",
  },
  {
    id: "faq-3",
    question: "Can you work alongside our in-house team?",
    answer:
      "Yes. Our engineers and designers plug straight into your repositories and project channels with direct communication and zero middlemen.",
  },
  {
    id: "faq-4",
    question: "What support is included after launch?",
    answer:
      "Corporate Web builds include 1 month of direct post-launch support, and we offer ongoing maintenance retainers covering security updates, uptime checks, and new features.",
  },
];
