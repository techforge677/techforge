import React from "react";
import { SERVICES } from "@/data/services";
import { CheckIcon } from "@/components/Icons";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow-mono text-[#D4FF24]">Services</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold tracking-[-0.03em] leading-[1] text-[#F2F4FA]">
              What We Offer
            </h2>
          </div>
          <p className="max-w-[420px] text-[16px] leading-[1.6] text-[#F2F4FA]/68">
            Six core capabilities covering brand systems, custom web engineering,
            and ongoing marketing.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="glass rounded-[22px] p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs tracking-[0.14em] text-[#D4FF24]">
                  {service.number}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F2F4FA]">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#F2F4FA]/70">
                  {service.description}
                </p>
              </div>

              <ul className="border-t border-white/[0.08] pt-4 space-y-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[14px] text-[#F2F4FA]/85"
                  >
                    <CheckIcon size={14} className="text-[#D4FF24] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
