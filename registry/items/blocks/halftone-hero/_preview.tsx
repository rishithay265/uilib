"use client";

import { HalftoneHero } from "./halftone-hero";

export function Preview() {
  return (
    <div className="w-full bg-halftone-bg p-4 sm:p-8">
      <HalftoneHero />
    </div>
  );
}
