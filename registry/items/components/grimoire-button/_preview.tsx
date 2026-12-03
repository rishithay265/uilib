"use client";

import { GrimoireButton } from "./grimoire-button";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <GrimoireButton>Embark</GrimoireButton>
        <GrimoireButton variant="secondary">Consult map</GrimoireButton>
        <GrimoireButton variant="ghost">Rest</GrimoireButton>
        <GrimoireButton variant="danger">Forsake</GrimoireButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <GrimoireButton size="sm">Small</GrimoireButton>
        <GrimoireButton size="lg">Begin the tale</GrimoireButton>
        <GrimoireButton size="icon" variant="secondary" aria-label="Bookmark">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M6 3h12v18l-6-4-6 4z" />
          </svg>
        </GrimoireButton>
        <GrimoireButton disabled>Sealed</GrimoireButton>
      </div>
    </div>
  );
}
