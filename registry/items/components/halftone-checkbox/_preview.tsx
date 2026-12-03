"use client";

import { HalftoneCheckbox } from "./halftone-checkbox";

export function Preview() {
  return (
    <fieldset className="flex w-full flex-col items-start gap-4 rounded-md bg-halftone-bg p-8 halftone-lettering font-halftone-body text-sm font-bold text-halftone-fg">
      <legend className="sr-only">Collection goals</legend>
      <label className="flex items-center gap-3">
        <HalftoneCheckbox defaultChecked />
        Collect every variant cover
      </label>
      <label className="flex items-center gap-3">
        <HalftoneCheckbox />
        Get it signed at the con
      </label>
      <label className="flex items-center gap-3">
        <HalftoneCheckbox indeterminate />
        Finish the back issues
      </label>
    </fieldset>
  );
}
