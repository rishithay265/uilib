"use client";

import { HalftoneProgress } from "./halftone-progress";

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-6 rounded-md bg-halftone-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-halftone-body text-halftone-fg">
      <HalftoneProgress label="Power level" value={72} />
      <HalftoneProgress label="Force field" value={38} tone="accent-2" />
      <HalftoneProgress label="Deadline" value={91} tone="danger" />
    </div>
  );
}
