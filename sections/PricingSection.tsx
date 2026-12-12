"use client";

import React from "react";
import { SITE_CONFIG } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

export function PricingSection() {
  const handleSelectTier = (services: readonly string[]) => {
    window.dispatchEvent(
      new CustomEvent("techforge:preselect-services", {
        detail: { services: [...services] },
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow-mono text-[#D4FF24]">Plans</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold tracking-[-0.03em] leading-[1] text-[#F2F4FA]">
              Custom Plans, Fair Quotes
            </h2>
          </div>
          <p className="max-w-[420px] text-[16px] leading-[1.6] text-[#F2F4FA]/68">
            No fixed rate cards—every build is scoped to your goals, timeline,
            and technical requirements.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {SITE_CONFIG.pricingTiers.map((tier) => (
            <article
              key={tier.id}
              className={cn(
                "clay-card p-6 sm:p-7 flex flex-col justify-between gap-7",
                tier.featured && "ring-1 ring-[#D4FF24]/40"
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F4FA]/55">
                    {tier.tag}
                  </span>
                  {tier.featured && (
                    <span className="clay clay-lime px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#F2F4FA]">
                  {tier.name}
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#F2F4FA]/70">
                  {tier.summary}
                </p>

                <ul className="border-t border-white/[0.08] pt-4 space-y-2.5">
                  {tier.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#F2F4FA]/85"
                    >
                      <CheckIcon
                        size={14}
                        className="mt-1 text-[#D4FF24] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTier(tier.preselectServices)}
                className={cn(
                  "clay w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 text-[14px] font-semibold",
                  tier.featured ? "clay-lime" : "clay-cobalt"
                )}
              >
                <span>Get a Custom Quote</span>
                <ArrowRightIcon size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
