import { cn } from "cn";
import * as React from "react";

type HalftoneBadgeVariant = "default" | "secondary" | "outline" | "danger" | "success";

type HalftoneBadgeProps = React.ComponentProps<"span"> & {
  variant?: HalftoneBadgeVariant;
  /** Tilts the sticker the way a cover price box sits slightly off the grid. */
  tilt?: "left" | "right" | "none";
};

const variantClasses: Record<HalftoneBadgeVariant, string> = {
  default: "bg-halftone-yellow text-halftone-caption-fg",
  secondary: "bg-halftone-accent-2 text-halftone-accent-2-fg",
  outline: "bg-halftone-surface text-halftone-fg",
  danger: "bg-halftone-danger text-halftone-danger-fg",
  success: "bg-halftone-success text-halftone-success-fg",
};

const tiltClasses = {
  left: "-rotate-3",
  right: "rotate-2",
  none: "",
} as const;

/** A cover-sticker label: inked box, flat process colour, set a few degrees off the grid. */
function HalftoneBadge({
  className,
  variant = "default",
  tilt = "left",
  ...props
}: HalftoneBadgeProps) {
  return (
    <span
      data-slot="halftone-badge"
      data-variant={variant}
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-[3px_5px_2px_4px] border-2 border-halftone-line px-2 pt-[3px] pb-0.5 font-halftone-display text-sm leading-none tracking-[0.08em] whitespace-nowrap uppercase shadow-[2px_2px_0_0_var(--halftone-line)]",
        "[&_svg]:size-3.5 [&_svg]:shrink-0",
        variantClasses[variant],
        tiltClasses[tilt],
        className,
      )}
      {...props}
    />
  );
}

export { HalftoneBadge, type HalftoneBadgeProps, type HalftoneBadgeVariant };
