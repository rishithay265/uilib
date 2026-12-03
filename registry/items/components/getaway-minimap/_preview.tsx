"use client";

import { GetawayMinimap } from "./getaway-minimap";

export function Preview() {
  return (
    <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayMinimap
        heading={35}
        health={78}
        armor={40}
        blips={[
          { x: 76, y: 22, kind: "objective", label: "Drop-off" },
          { x: 30, y: 64, kind: "ally", label: "Driver" },
          { x: 64, y: 70, kind: "hostile", label: "Patrol" },
          { x: 14, y: 50, kind: "shop", label: "Garage" },
        ]}
      />
    </div>
  );
}
