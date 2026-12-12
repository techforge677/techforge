"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ProjectItem } from "@/data/projects";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "./Icons";

interface PortfolioModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function PortfolioModal({ project, onClose }: PortfolioModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030407]/82 p-4 sm:p-6 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto rounded-[24px] p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4FF24]">
            {project.category} • {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="clay clay-surface inline-flex h-9 w-9 shrink-0 items-center justify-center"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        <h3
          id="portfolio-modal-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F2F4FA]"
        >
          {project.title}
        </h3>

        <p className="text-[16px] leading-[1.6] text-[#F2F4FA]/78">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.deliverables.map((item) => (
            <span
              key={item}
              className="clay clay-cobalt inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium"
            >
              <CheckIcon size={13} className="text-[#D4FF24]" />
              <span>{item}</span>
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/[0.1] flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4FA]/50">
            {project.sectorLabel}
          </span>
          <Link
            href="/#contact"
            onClick={onClose}
            className="clay clay-lime inline-flex min-h-[44px] items-center gap-2 px-5 text-[14px] font-semibold"
          >
            <span>Start Similar Build</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
