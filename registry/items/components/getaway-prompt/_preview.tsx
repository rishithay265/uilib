"use client";

import { GetawayKey, GetawayMark, GetawayObjective, GetawayPrompt } from "./getaway-prompt";

export function Preview() {
  return (
    <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayPrompt className="self-start">
        Hold <GetawayKey>E</GetawayKey> to hotwire the car. Press <GetawayKey>Shift</GetawayKey> to
        sprint.
      </GetawayPrompt>
      <GetawayObjective className="mt-10">
        Drive <GetawayMark tone="accent-2">Marla</GetawayMark> to the{" "}
        <GetawayMark tone="gold">harbor warehouse</GetawayMark> before the{" "}
        <GetawayMark tone="accent">patrol</GetawayMark> arrives.
      </GetawayObjective>
    </div>
  );
}
