"use client";

import { GetawayHeatMeter } from "./getaway-heat-meter";

export function Preview() {
  return (
    <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <div className="flex flex-col items-end gap-4 getaway-glass p-5">
        <GetawayHeatMeter level={0} />
        <GetawayHeatMeter level={2} pursuit={false} />
        <GetawayHeatMeter level={4} />
        <GetawayHeatMeter level={6} max={6} label="Alert" />
      </div>
    </div>
  );
}
