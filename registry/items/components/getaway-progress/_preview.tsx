"use client";

import { GetawayProgress } from "./getaway-progress";

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-5 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 px-[max(2rem,calc((100%-36rem)/2))] font-getaway-body text-getaway-fg">
      <GetawayProgress label="Health" value={82} tone="health" />
      <GetawayProgress label="Armor" value={40} tone="armor" />
      <GetawayProgress label="Heist prep" value={64} tone="accent" segments={4} />
      <GetawayProgress label="Laundered" value={23} tone="cash" segments={1} />
    </div>
  );
}
