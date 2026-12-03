"use client";

import { HalftoneSwitch } from "./halftone-switch";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-5 rounded-md bg-halftone-bg p-8 halftone-lettering font-halftone-body text-sm font-bold text-halftone-fg">
      <label className="flex items-center gap-3">
        <HalftoneSwitch defaultChecked />
        Sound effects
      </label>
      <label className="flex items-center gap-3">
        <HalftoneSwitch />
        Thought balloons
      </label>
      <label className="flex items-center gap-3 opacity-80">
        <HalftoneSwitch disabled />
        Letters page (soon)
      </label>
    </div>
  );
}
