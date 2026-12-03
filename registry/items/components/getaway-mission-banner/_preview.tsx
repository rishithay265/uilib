"use client";

import { GetawayMissionBanner } from "./getaway-mission-banner";

export function Preview() {
  return (
    <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayMissionBanner kicker="The Harbor Job" title="Job complete" reward="+$12,500">
        Clean exit. No witnesses.
      </GetawayMissionBanner>
      <GetawayMissionBanner status="failed" title="Job failed">
        The van was spotted on the coast road.
      </GetawayMissionBanner>
      <GetawayMissionBanner status="new" kicker="New contact" title="Night shift" />
    </div>
  );
}
