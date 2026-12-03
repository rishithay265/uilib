"use client";

import { HalftoneAlert } from "./halftone-alert";

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-5 rounded-md bg-halftone-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-halftone-body text-halftone-fg">
      <HalftoneAlert title="Meanwhile…">Your draft was saved to the secret vault.</HalftoneAlert>
      <HalftoneAlert variant="success" title="Saved the day!">
        All twelve pages went to the printer on time.
      </HalftoneAlert>
      <HalftoneAlert variant="danger" role="alert" title="Danger!">
        The deadline is in one hour and the inker is missing.
      </HalftoneAlert>
    </div>
  );
}
