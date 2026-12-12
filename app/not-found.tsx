import React from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-[100svh] flex flex-col justify-between px-4 sm:px-6 lg:px-10 py-10">
      <div className="mx-auto w-full max-w-[1360px]">
        <Link href="/" className="inline-flex">
          <BrandMark />
        </Link>
      </div>

      <div className="mx-auto w-full max-w-[1360px] my-auto py-16">
        <div className="glass max-w-[680px] rounded-[28px] p-8 sm:p-12 space-y-6">
          <p className="eyebrow-mono text-[#D4FF24]">Error 404 • Off Route</p>
          <h1 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#F2F4FA]">
            Page Not Found
          </h1>
          <p className="text-[17px] leading-[1.6] text-[#F2F4FA]/70">
            The route you requested isn&apos;t forged here. Jump back to the
            studio homepage or browse our portfolio showcase.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/"
              className="clay clay-lime inline-flex min-h-[48px] items-center gap-2.5 px-6 text-[14px] font-semibold"
            >
              <ArrowLeftIcon size={16} />
              <span>Return Home</span>
            </Link>
            <Link
              href="/portfolio"
              className="glass glass-interactive inline-flex min-h-[48px] items-center rounded-full px-6 text-[14px] font-medium text-[#F2F4FA]"
            >
              Browse Portfolio
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1360px] font-mono text-[12px] uppercase tracking-[0.14em] text-[#F2F4FA]/45">
        Techforge Digital • Software House • Digital Agency
      </div>
    </main>
  );
}
