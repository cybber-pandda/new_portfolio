"use client";

import { useEffect, useRef } from "react";

/**
 * AnimatedBackground
 * Renders the global background: grid, gradient blobs, and radial vignette.
 * Fixed position so it stays behind all sections.
 */
export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-70" />

      {/* Primary blob — cyan */}
      <div
        className="blob absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle at center, rgba(6,182,212,0.6) 0%, rgba(59,130,246,0.3) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Secondary blob — purple/blue */}
      <div
        className="blob blob-delay-2 absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle at center, rgba(139,92,246,0.5) 0%, rgba(59,130,246,0.3) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Tertiary blob — bottom */}
      <div
        className="blob blob-delay-4 absolute -bottom-40 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle at center, rgba(6,182,212,0.4) 0%, rgba(139,92,246,0.3) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(10,14,23,0.8) 100%)",
        }}
      />
    </div>
  );
}
