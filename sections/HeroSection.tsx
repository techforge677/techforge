import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-10 pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1200px] space-y-8">
        <p className="eyebrow-mono text-[#D4FF24]">{SITE_CONFIG.categoryLine}</p>

        <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.92] text-[#F2F4FA] text-[clamp(3rem,8.5vw,7.25rem)] max-w-[960px]">
          We Build{" "}
          <span className="text-outline-hero">Digital</span>{" "}
          <span className="relative inline-block pb-2">
            Excellence
            <svg
              viewBox="0 0 440 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-0 w-full h-3 sm:h-4"
            >
              <path
                d="M4 14C110 5 260 4 434 12"
                stroke="#D4FF24"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="max-w-[580px] text-[17px] sm:text-[19px] leading-[1.6] text-[#F2F4FA]/72">
          Scalable corporate websites, e-commerce storefronts, brand identity
          systems, and social campaigns—engineered to grow your business.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Link
            href="#contact"
            className="clay clay-lime inline-flex min-h-[50px] items-center gap-2.5 px-7 text-[15px] font-semibold"
          >
            <span>Start Project</span>
            <ArrowRightIcon size={17} />
          </Link>

          <Link
            href="/portfolio"
            className="glass glass-interactive inline-flex min-h-[50px] items-center gap-2.5 rounded-full px-7 text-[15px] font-medium text-[#F2F4FA]"
          >
            <span>View Portfolio</span>
            <ArrowUpRightIcon size={17} className="text-[#D4FF24]" />
          </Link>
        </div>

        <p className="border-t border-white/[0.1] pt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-[#F2F4FA]/50">
          Brand Identity • Next.js Web • E-Commerce • Social Media Growth
        </p>
      </div>
    </section>
  );
}
