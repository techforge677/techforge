"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";
import { CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 90) setHidden(false);
      else if (y > lastY + 8 && !mobileOpen) setHidden(true);
      else if (y < lastY - 8) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 transition-transform duration-300 pointer-events-none",
          hidden ? "-translate-y-28" : "translate-y-0"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="liquid pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-6"
        >
          <Link href="/" aria-label="Techforge Digital Home">
            <BrandMark compact />
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const active = item.href === "/portfolio" && pathname === "/portfolio";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors",
                      active
                        ? "bg-white/10 text-[#D4FF24]"
                        : "text-[#F2F4FA]/75 hover:bg-white/[0.06] hover:text-[#F2F4FA]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link
              href="/#contact"
              className="clay clay-lime inline-flex min-h-[40px] items-center justify-center px-5 text-[14px] font-semibold"
            >
              Talk
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              aria-label="Open navigation menu"
              className="clay clay-surface inline-flex h-[40px] w-[40px] items-center justify-center lg:hidden"
            >
              <MenuIcon size={18} />
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="liquid fixed inset-0 z-[70] flex flex-col justify-between bg-[#030407]/95 px-6 pt-6 pb-8 backdrop-blur-2xl lg:hidden overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <BrandMark compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="clay clay-surface inline-flex h-[44px] w-[44px] items-center justify-center"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <ul className="my-8 space-y-2">
            {SITE_CONFIG.navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/[0.08] py-3.5 hover:border-[#D4FF24]/40 transition-colors"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-[#D4FF24]">
                    {item.number}
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#F2F4FA]">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="glass rounded-[20px] p-5 space-y-2.5 text-sm text-[#F2F4FA]/80">
            <p className="eyebrow-mono text-[#D4FF24]">Get in Touch</p>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="flex items-center gap-2.5 hover:text-[#D4FF24]"
            >
              <PhoneIcon size={16} className="text-[#D4FF24]" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="flex items-center gap-2.5 hover:text-[#D4FF24]"
            >
              <MailIcon size={16} className="text-[#D4FF24]" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
