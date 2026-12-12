"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <header className="lg:col-span-4 space-y-3">
          <p className="eyebrow-mono text-[#D4FF24]">FAQ</p>
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-[1] tracking-[-0.03em] text-[#F2F4FA]">
            Common Questions
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#F2F4FA]/68">
            Quick answers on our scope, timelines, and post-launch support.
          </p>
        </header>

        <div className="lg:col-span-8 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="glass rounded-[20px] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24]"
                >
                  <span className="font-display text-lg font-semibold text-[#F2F4FA]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "clay shrink-0 inline-flex h-8 w-8 items-center justify-center font-mono text-base",
                      isOpen ? "clay-lime" : "clay-surface"
                    )}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p
                    id={`faq-answer-${item.id}`}
                    className="px-6 pb-5 text-[15px] leading-[1.6] text-[#F2F4FA]/75"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
