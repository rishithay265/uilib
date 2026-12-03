"use client";

import { GetawayCheckbox } from "./getaway-checkbox";

export function Preview() {
  return (
    <fieldset className="flex w-full flex-col items-start gap-3 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body font-semibold text-getaway-fg">
      <legend className="mb-2 getaway-caps text-xs text-getaway-muted">Objectives</legend>
      <label className="flex items-center gap-3">
        <GetawayCheckbox defaultChecked />
        Steal the plans
      </label>
      <label className="flex items-center gap-3">
        <GetawayCheckbox indeterminate />
        Recruit a driver (1/2)
      </label>
      <label className="flex items-center gap-3">
        <GetawayCheckbox />
        Lose the tail
      </label>
    </fieldset>
  );
}
