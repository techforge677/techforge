import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: `Portfolio | ${SITE_CONFIG.name}`,
  description:
    "Explore Techforge Digital's portfolio across corporate websites, branding suites, custom e-commerce platforms, social media campaigns, and Web3 interfaces.",
  openGraph: {
    title: `Portfolio | ${SITE_CONFIG.name}`,
    description:
      "Filterable showcase of web development, identity design, e-commerce, social campaigns, and Web3 builds.",
    url: `${SITE_CONFIG.url}/portfolio`,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
