"use client";

import { HalftoneButton } from "./halftone-button";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <HalftoneButton size="lg">Assemble!</HalftoneButton>
      <HalftoneButton variant="secondary">Read issue #1</HalftoneButton>
      <HalftoneButton variant="ghost">Skip intro</HalftoneButton>
      <HalftoneButton variant="danger" size="sm">
        Self-destruct
      </HalftoneButton>
      <HalftoneButton size="icon" aria-label="Next page">
        →
      </HalftoneButton>
      <HalftoneButton disabled>Sold out</HalftoneButton>
    </div>
  );
}
