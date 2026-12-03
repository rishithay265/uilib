import { cn } from "cn";
import * as React from "react";

type CathodeBadgeVariant = "default" | "secondary" | "outline" | "danger" | "success";

type CathodeBadgeProps = React.ComponentProps<"span"> & {
  variant?: CathodeBadgeVariant;
  /** Adds a status lamp before the text. `blink` pulses it (skipped under reduced motion). */
  lamp?: "on" | "blink";
};

const variantClasses: Record<CathodeBadgeVariant, string> = {
  default: "cathode-inverse",
  secondary: "text-cathode-fg cathode-glow shadow-[inset_0_0_0_1px_var(--cathode-fg)]",
  outline: "text-cathode-muted shadow-[inset_0_0_0_1px_var(--cathode-line)]",
  danger: "bg-cathode-danger text-cathode-danger-fg",
  success: "bg-cathode-success text-cathode-success-fg",
};

/** A status code in a box, the way a terminal prints `[ONLINE]`. */
function CathodeBadge({
  className,
  variant = "default",
  lamp,
  children,
  ...props
}: CathodeBadgeProps) {
  return (
    <span
      data-slot="cathode-badge"
      data-variant={variant}
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 px-1.5 pt-px font-cathode-display text-base leading-5 tracking-[0.14em] whitespace-nowrap uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {lamp ? (
        <span
          aria-hidden="true"
          data-cathode-motion=""
          className={cn(
            "size-1.5 bg-current shadow-[0_0_6px_currentColor]",
            lamp === "blink" && "motion-safe:animate-[cathode-blink_1.1s_steps(1)_infinite]",
          )}
        />
      ) : null}
      {children}
    </span>
  );
}

export { CathodeBadge, type CathodeBadgeProps, type CathodeBadgeVariant };
