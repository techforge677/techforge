import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { BrandMark } from "@/components/BrandMark";
import { DownloadIcon } from "@/components/Icons";

export function FooterSection() {
  return (
    <footer className="relative z-10 border-t border-white/[0.1] py-12 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1200px] space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex">
              <BrandMark />
            </Link>
            <p className="max-w-[380px] text-[14px] leading-[1.6] text-[#F2F4FA]/65">
              {SITE_CONFIG.description}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4 space-y-3">
            <p className="eyebrow-mono text-[#D4FF24]">Navigate</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[#F2F4FA]/75">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#D4FF24] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={SITE_CONFIG.companyPortfolioPdf}
              download
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#D4FF24] hover:underline pt-1"
            >
              <DownloadIcon size={14} />
              <span>Download Company Portfolio (PDF)</span>
            </a>
          </nav>

          <div className="md:col-span-3 space-y-2 text-[14px] text-[#F2F4FA]/75">
            <p className="eyebrow-mono text-[#D4FF24]">Connect</p>
            <p>
              <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-[#D4FF24]">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="hover:text-[#D4FF24] break-all"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[#F2F4FA]/50">
          <p>© 2026 Techforge Digital. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
            {SITE_CONFIG.categoryLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
