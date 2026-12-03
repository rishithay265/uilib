"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

function GrimoireTabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="grimoire-tabs"
      className={cn("flex flex-col gap-4 font-grimoire-body text-grimoire-fg", className)}
      {...props}
    />
  );
}

/** Chapter headings across a gilt rule; a rubric bookmark ribbon hangs from the open chapter. */
function GrimoireTabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="grimoire-tabs-list"
      className={cn(
        "relative flex flex-wrap justify-center gap-1 border-b border-grimoire-gold pb-px",
        className,
      )}
      {...props}
    />
  );
}

function GrimoireTabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="grimoire-tabs-tab"
      data-grimoire-motion=""
      className={cn(
        "relative px-4 pt-2 pb-3 font-grimoire-display text-xs font-semibold tracking-[0.18em] text-grimoire-muted uppercase transition-colors",
        "after:absolute after:top-full after:left-1/2 after:h-0 after:w-3.5 after:-translate-x-1/2 after:bg-grimoire-rubric after:transition-[height] after:duration-200 after:[clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]",
        "hover:text-grimoire-fg data-active:text-grimoire-fg data-active:after:h-4",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-grimoire-focus",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function GrimoireTabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="grimoire-tabs-panel"
      className={cn(
        "px-2 pt-2 text-[1.05rem] leading-relaxed",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grimoire-focus",
        className,
      )}
      {...props}
    />
  );
}

export { GrimoireTabs, GrimoireTabsList, GrimoireTabsPanel, GrimoireTabsTab };
