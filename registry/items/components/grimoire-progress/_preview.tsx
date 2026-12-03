"use client";

import { GrimoireProgress } from "./grimoire-progress";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="grid w-full max-w-md gap-5">
        <GrimoireProgress label="Vitality" tone="health" value={72} />
        <GrimoireProgress label="Aether" tone="mana" value={45} />
        <GrimoireProgress label="Stamina" tone="stamina" value={88} />
        <GrimoireProgress label="Renown" tone="experience" value={30} />
      </div>
    </div>
  );
}
