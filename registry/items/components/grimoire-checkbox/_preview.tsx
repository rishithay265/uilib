"use client";

import { GrimoireCheckbox } from "./grimoire-checkbox";

const tasks = [
  ["Speak with the ferryman", true],
  ["Recover the bell clapper", false],
  ["Light the three beacons", false],
] as const;

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="flex flex-col gap-3">
        {tasks.map(([label, done]) => (
          <label key={label} className="flex items-center gap-3 text-lg">
            <GrimoireCheckbox defaultChecked={done} />
            {label}
          </label>
        ))}
        <label className="flex items-center gap-3 text-lg">
          <GrimoireCheckbox indeterminate />
          Gather moonpetals (2 of 5)
        </label>
      </div>
    </div>
  );
}
