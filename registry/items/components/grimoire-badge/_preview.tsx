"use client";

import { GrimoireBadge } from "./grimoire-badge";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="flex flex-wrap justify-center gap-3">
        <GrimoireBadge>Main quest</GrimoireBadge>
        <GrimoireBadge variant="secondary">Arcane</GrimoireBadge>
        <GrimoireBadge variant="outline">Lore</GrimoireBadge>
        <GrimoireBadge variant="danger">Cursed</GrimoireBadge>
        <GrimoireBadge variant="success">Blessed</GrimoireBadge>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <GrimoireBadge variant="common">Common</GrimoireBadge>
        <GrimoireBadge variant="uncommon">Uncommon</GrimoireBadge>
        <GrimoireBadge variant="rare">Rare</GrimoireBadge>
        <GrimoireBadge variant="epic">Epic</GrimoireBadge>
        <GrimoireBadge variant="legendary">Legendary</GrimoireBadge>
      </div>
    </div>
  );
}
