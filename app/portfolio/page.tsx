"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/Icons";
import { PortfolioModal } from "@/components/PortfolioModal";
import { FooterSection } from "@/sections/FooterSection";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <main className="relative z-10 pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px] space-y-10">
          <header className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-[#F2F4FA]/65 hover:text-[#D4FF24] transition-colors"
            >
              <ArrowLeftIcon size={15} />
              <span>Back to Home</span>
            </Link>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.96] tracking-[-0.03em] text-[#F2F4FA]">
              Portfolio
            </h1>
            <p className="max-w-[540px] text-[16px] leading-[1.6] text-[#F2F4FA]/68">
              Web platforms, brand identity suites, online storefronts, social
              campaigns, and Web3 interfaces.
            </p>
          </header>

          <div
            role="tablist"
            aria-label="Filter portfolio items by category"
            className="flex flex-wrap gap-2 border-y border-white/[0.1] py-4"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "clay min-h-[40px] px-4 font-mono text-[11px] uppercase tracking-[0.12em]",
                    active
                      ? "clay-lime font-semibold"
                      : "clay-surface text-[#F2F4FA]/85"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((project) => (
              <article key={project.id}>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="glass glass-interactive group h-full w-full rounded-[22px] p-6 text-left flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4FF24]">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#F2F4FA]/45">
                        {project.year}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F4FA] group-hover:text-[#D4FF24] transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-[15px] leading-[1.6] text-[#F2F4FA]/68">
                      {project.summary}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.08] pt-4 flex items-center justify-between gap-2 w-full">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4FA]/75 truncate">
                      {project.deliverables.join(" • ")}
                    </span>
                    <ArrowUpRightIcon
                      size={16}
                      className="text-[#F2F4FA]/45 group-hover:text-[#D4FF24] shrink-0"
                    />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </main>

      <FooterSection />

      <PortfolioModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
