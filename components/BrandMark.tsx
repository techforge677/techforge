import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
}

/**
 * Renders the custom Techforge Digital logo artwork (transparent PNG).
 */
export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src="/images/techforge-logo.png"
        alt="Techforge Digital"
        width={945}
        height={240}
        priority
        className={cn(
          "w-auto object-contain",
          compact ? "h-12 sm:h-14" : "h-16 sm:h-20"
        )}
      />
    </span>
  );
}
