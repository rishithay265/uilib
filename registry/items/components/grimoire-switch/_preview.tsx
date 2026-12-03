"use client";

import { GrimoireSwitch } from "./grimoire-switch";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="flex flex-col gap-4">
        {(
          [
            ["Torchlight", true],
            ["Ambient chanting", false],
            ["Permadeath", false],
          ] as const
        ).map(([label, on]) => (
          <label key={label} className="flex items-center justify-between gap-10 text-lg">
            {label}
            <GrimoireSwitch defaultChecked={on} />
          </label>
        ))}
        <label className="flex items-center justify-between gap-10 text-lg opacity-80">
          Sealed by the order
          <GrimoireSwitch disabled />
        </label>
      </div>
    </div>
  );
}
