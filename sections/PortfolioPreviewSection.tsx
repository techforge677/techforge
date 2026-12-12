"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, ProjectItem } from "@/data/projects";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { PortfolioModal } from "@/components/PortfolioModal";

const FEATURED = PROJECTS.slice(0, 3);

export function PortfolioPreviewSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="portfolio-preview"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1200px] space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow-mono text-[#D4FF24]">Selected Work</p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold tracking-[-0.03em] leading-[1] text-[#F2F4FA]">
              Work That Speaks For Itself
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="clay clay-lime inline-flex min-h-[46px] items-center gap-2 px-6 text-[14px] font-semibold self-start md:self-auto"
          >
            <span>View All Items</span>
            <ArrowRightIcon size={15} />
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURED.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="glass glass-interactive group rounded-[22px] p-6 text-left flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF24]"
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
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F4FA] group-hover:text-[#D4FF24] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#F2F4FA]/70">
                  {project.summary}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F4FA]/75 group-hover:text-[#D4FF24] border-t border-white/[0.08] pt-4 w-full justify-between">
                <span>{project.deliverables.join(" • ")}</span>
                <ArrowUpRightIcon size={15} className="shrink-0" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <PortfolioModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
