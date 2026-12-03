"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

function HalftoneTabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="halftone-tabs"
      className={cn("flex flex-col gap-0 font-halftone-body text-halftone-fg", className)}
      {...props}
    />
  );
}

/** A row of caption boxes; the active one turns yellow and lifts onto its shadow. */
function HalftoneTabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="halftone-tabs-list"
      className={cn("relative z-10 -mb-[3px] flex flex-wrap items-end gap-1.5 pl-2", className)}
      {...props}
    />
  );
}

function HalftoneTabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="halftone-tabs-tab"
      data-halftone-motion=""
      className={cn(
        "relative rounded-t-[4px] border-3 border-b-0 border-halftone-line bg-halftone-surface-2 px-4 pt-1.5 pb-1 font-halftone-display text-lg leading-none tracking-[0.06em] text-halftone-muted uppercase transition-[padding,background-color,color] duration-100",
        "hover:text-halftone-fg data-active:bg-halftone-caption data-active:pt-2.5 data-active:pb-1.5 data-active:text-halftone-caption-fg",
        "focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-halftone-focus focus-visible:outline-dashed",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function HalftoneTabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="halftone-tabs-panel"
      className={cn(
        "halftone-drop rounded-[2px] border-3 border-halftone-line p-5 text-sm [--halftone-fill:var(--halftone-surface)]",
        "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-halftone-focus focus-visible:outline-dashed",
        className,
      )}
      {...props}
    />
  );
}

export { HalftoneTabs, HalftoneTabsList, HalftoneTabsPanel, HalftoneTabsTab };
