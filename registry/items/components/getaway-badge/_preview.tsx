"use client";

import { GetawayBadge } from "./getaway-badge";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayBadge>New contact</GetawayBadge>
      <GetawayBadge variant="secondary">Side job</GetawayBadge>
      <GetawayBadge variant="outline">Garage 2/10</GetawayBadge>
      <GetawayBadge variant="success">+$2,500</GetawayBadge>
      <GetawayBadge variant="danger">Wanted</GetawayBadge>
    </div>
  );
}
