"use client";

import { HalftoneBalloon } from "../halftone-balloon/halftone-balloon";
import { HalftoneBurst } from "../halftone-burst/halftone-burst";
import { HalftonePanel, HalftonePanelGrid } from "./halftone-panel";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-10 rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <HalftonePanelGrid className="w-full max-w-2xl">
        <HalftonePanel span={4} caption="Meanwhile, at the harbour…" tone="dots">
          <HalftoneBalloon className="self-start">Is that our ship?</HalftoneBalloon>
        </HalftonePanel>
        <HalftonePanel span={2} rows={2} tone="night" className="items-center justify-center">
          <p className="font-halftone-display text-4xl leading-none tracking-wide uppercase">
            Pier 9
          </p>
        </HalftonePanel>
        <HalftonePanel span={2} tone="speedlines" className="items-center justify-center">
          <HalftoneBurst className="w-36 [&>span:last-child]:text-2xl">Vroom</HalftoneBurst>
        </HalftonePanel>
        <HalftonePanel span={2} caption="Too late." />
      </HalftonePanelGrid>
    </div>
  );
}
