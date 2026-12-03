import { cn } from "cn";
import * as React from "react";

type GrimoireBadgeVariant =
  | "default"
  | "secondary"
  | "outline"
  | "danger"
  | "success"
  | "common"
  | "uncommon"
  | "rare"
  | "epic"
  | "legendary";

type GrimoireBadgeProps = React.ComponentProps<"span"> & {
  variant?: GrimoireBadgeVariant;
};

const variantClasses: Record<GrimoireBadgeVariant, string> = {
  default: "bg-grimoire-accent text-grimoire-accent-fg",
  secondary: "bg-grimoire-accent-2 text-grimoire-accent-2-fg",
  outline:
    "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-fg",
  danger: "bg-grimoire-danger text-grimoire-danger-fg",
  success: "bg-grimoire-success text-grimoire-success-fg",
  common:
    "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-common",
  uncommon:
    "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-uncommon",
  rare: "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-rare",
  epic: "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-epic",
  legendary:
    "bg-grimoire-surface shadow-[inset_0_1px_0_currentColor,inset_0_-1px_0_currentColor] text-grimoire-legendary",
};

/**
 * A swallowtail ribbon in small capitals. Besides the shared variants it carries the five
 * loot-rarity tiers, which print the tier colour on a parchment ribbon.
 */
function GrimoireBadge({ className, variant = "default", ...props }: GrimoireBadgeProps) {
  return (
    <span
      data-slot="grimoire-badge"
      data-variant={variant}
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 px-3.5 pt-[0.3rem] pb-1 font-grimoire-display text-[0.65rem] leading-none font-bold tracking-[0.18em] whitespace-nowrap uppercase [clip-path:polygon(0_0,100%_0,calc(100%-6px)_50%,100%_100%,0_100%,6px_50%)]",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export { GrimoireBadge, type GrimoireBadgeProps, type GrimoireBadgeVariant };
