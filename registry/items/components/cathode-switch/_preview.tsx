"use client";

import { CathodeSwitch } from "./cathode-switch";

export function Preview() {
  return (
    <div className="grid w-full gap-3 bg-cathode-bg p-8 px-[max(2rem,calc((100%-24rem)/2))] font-cathode-body text-sm text-cathode-fg">
      {(
        [
          ["Auto-pilot", true],
          ["Cryo cycle", false],
          ["Beacon", true],
        ] as const
      ).map(([label, checked]) => (
        <label key={label} className="flex items-center justify-between gap-6">
          <span className="cathode-label text-lg">{label}</span>
          <CathodeSwitch defaultChecked={checked} />
        </label>
      ))}
    </div>
  );
}
