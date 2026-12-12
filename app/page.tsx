import React from "react";
import { HeroSection } from "@/sections/HeroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { PortfolioPreviewSection } from "@/sections/PortfolioPreviewSection";
import { PricingSection } from "@/sections/PricingSection";
import { FaqSection } from "@/sections/FaqSection";
import { ContactSection } from "@/sections/ContactSection";
import { FooterSection } from "@/sections/FooterSection";

export default function HomePage() {
  return (
    <main className="relative z-10">
      <HeroSection />
      <ServicesSection />
      <PortfolioPreviewSection />
      <PricingSection />
      <FaqSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
