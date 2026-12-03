import { cn } from "cn";
import * as React from "react";

type GetawayBadgeVariant = "default" | "secondary" | "outline" | "danger" | "success";

type GetawayBadgeProps = React.ComponentProps<"span"> & {
  variant?: GetawayBadgeVariant;
};

const variantClasses: Record<GetawayBadgeVariant, string> = {
  default: "bg-getaway-accent text-getaway-accent-fg",
  secondary: "bg-getaway-accent-2 text-getaway-accent-2-fg",
  outline: "bg-getaway-surface-2 text-getaway-fg",
  danger: "bg-getaway-danger text-getaway-danger-fg",
  success: "bg-getaway-success text-getaway-success-fg",
};

/** A raked HUD tag: a slanted parallelogram of flat colour with tracked condensed caps. */
function GetawayBadge({ className, variant = "default", ...props }: GetawayBadgeProps) {
  return (
    <span
      data-slot="getaway-badge"
      data-variant={variant}
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 px-3 py-1 getaway-caps text-[0.7rem] leading-none whitespace-nowrap [clip-path:polygon(7px_0,100%_0,calc(100%-7px)_100%,0_100%)]",
        "[&_svg]:size-3 [&_svg]:shrink-0",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export { GetawayBadge, type GetawayBadgeProps, type GetawayBadgeVariant };
