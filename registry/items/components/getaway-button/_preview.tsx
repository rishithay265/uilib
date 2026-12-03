"use client";

import { GetawayButton } from "./getaway-button";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayButton size="lg" hint="E">
        Start job
      </GetawayButton>
      <GetawayButton variant="secondary">Call a ride</GetawayButton>
      <GetawayButton variant="ghost">Back</GetawayButton>
      <GetawayButton variant="danger" size="sm" hint="X">
        Abort
      </GetawayButton>
      <GetawayButton size="icon" variant="secondary" aria-label="Open map">
        ◎
      </GetawayButton>
      <GetawayButton disabled>Locked</GetawayButton>
    </div>
  );
}
