"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

function CathodeTabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="cathode-tabs"
      className={cn("flex flex-col font-cathode-body text-cathode-fg", className)}
      {...props}
    />
  );
}

/** A function-key bar along the top of the screen. */
function CathodeTabsList({ className, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="cathode-tabs-list"
      className={cn("flex flex-wrap gap-x-1 border-b border-cathode-line", className)}
      {...props}
    />
  );
}

type CathodeTabsTabProps = TabsPrimitive.Tab.Props & {
  /** The function-key legend printed before the label, e.g. `"F1"`. */
  fkey?: string;
};

function CathodeTabsTab({ className, fkey, children, ...props }: CathodeTabsTabProps) {
  return (
    <TabsPrimitive.Tab
      data-slot="cathode-tabs-tab"
      className={cn(
        "group/tab flex items-center gap-1.5 px-2 pt-1 pb-0.5 font-cathode-display text-xl leading-none tracking-[0.12em] text-cathode-muted uppercase",
        "hover:text-cathode-fg data-active:cathode-inverse",
        "focus-visible:outline-1 focus-visible:-outline-offset-3 focus-visible:outline-cathode-focus focus-visible:outline-dashed",
        "data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {fkey ? <span className="opacity-60 group-data-active/tab:opacity-80">{fkey}</span> : null}
      {children}
    </TabsPrimitive.Tab>
  );
}

function CathodeTabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="cathode-tabs-panel"
      className={cn(
        "cathode-screen p-4 text-sm leading-relaxed [&>*]:relative [&>*]:z-[2]",
        "focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-cathode-focus focus-visible:outline-dashed",
        className,
      )}
      {...props}
    />
  );
}

export { CathodeTabs, CathodeTabsList, CathodeTabsPanel, CathodeTabsTab, type CathodeTabsTabProps };
