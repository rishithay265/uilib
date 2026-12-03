"use client";

import { GetawaySwitch } from "./getaway-switch";

const settings: { label: string; checked: boolean; labels?: [string, string] }[] = [
  { label: "Radio in cars", checked: true },
  { label: "Subtitles", checked: false },
  { label: "Camera", checked: true, labels: ["Manual", "Auto"] },
];

export function Preview() {
  return (
    <div className="grid w-full gap-3 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 px-[max(2rem,calc((100%-28rem)/2))] font-getaway-body font-semibold text-getaway-fg">
      {settings.map(({ label, checked, labels }) => (
        <label
          key={label}
          className="flex items-center justify-between gap-6 getaway-glass px-4 py-2.5"
        >
          {label}
          <GetawaySwitch defaultChecked={checked} labels={labels} />
        </label>
      ))}
    </div>
  );
}
