"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

function GetawayTabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="getaway-tabs"
      className={cn("flex flex-col gap-2 font-getaway-body text-getaway-fg", className)}
      {...props}
    />
  );
}

/** The pause-menu tab strip: a row of glass slats, the live one inverted with a neon underline. */
function GetawayTabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="getaway-tabs-list"
      className={cn("relative flex gap-1 overflow-x-auto", className)}
      {...props}
    />
  );
}

function GetawayTabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="getaway-tabs-tab"
      data-getaway-motion=""
      className={cn(
        "relative flex-1 getaway-glass px-4 py-2.5 getaway-caps text-xs whitespace-nowrap text-getaway-muted transition-colors",
        "hover:text-getaway-fg data-active:bg-getaway-fg data-active:text-getaway-bg data-active:shadow-[inset_0_-3px_0_var(--getaway-accent)]",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-getaway-focus",
        "data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

function GetawayTabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="getaway-tabs-panel"
      className={cn(
        "getaway-glass p-4 text-sm font-medium motion-safe:animate-[getaway-slide_180ms_ease-out]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-getaway-focus",
        className,
      )}
      {...props}
    />
  );
}

export { GetawayTabs, GetawayTabsList, GetawayTabsPanel, GetawayTabsTab };
