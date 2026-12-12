"use client";

import React from "react";

/**
 * Midnight #030407 backdrop with restrained Cobalt (#0203E2) ambient depth.
 */
export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030407]"
      aria-hidden="true"
      style={{
        backgroundImage: [
          "radial-gradient(circle at 18% 12%, rgba(2, 3, 226, 0.22) 0%, transparent 48%)",
          "radial-gradient(circle at 86% 68%, rgba(2, 3, 226, 0.16) 0%, transparent 50%)",
        ].join(", "),
      }}
    />
  );
}
