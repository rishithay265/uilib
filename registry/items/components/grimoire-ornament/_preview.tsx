"use client";

import { GrimoireCorners, GrimoireDivider } from "./grimoire-ornament";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <GrimoireDivider className="w-full max-w-md" />
      <GrimoireDivider className="w-full max-w-md" label="Chapter the Third" />
      <div className="relative grid h-40 w-full max-w-sm place-items-center grimoire-parchment grimoire-frame">
        <GrimoireCorners />
        <p className="font-grimoire-display text-sm tracking-[0.2em] uppercase">Filigree corners</p>
      </div>
    </div>
  );
}
