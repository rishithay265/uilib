import { cn } from "cn";
import * as React from "react";

type GetawayButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type GetawayButtonSize = "sm" | "md" | "lg" | "icon";

type GetawayButtonProps = React.ComponentProps<"button"> & {
  variant?: GetawayButtonVariant;
  size?: GetawayButtonSize;
  /** A controller-style key hint shown before the label, e.g. `"E"` or `"↵"`. Decorative. */
  hint?: string;
};

const variantClasses: Record<GetawayButtonVariant, string> = {
  primary:
    "bg-getaway-fg text-getaway-bg shadow-[inset_4px_0_0_var(--getaway-accent)] hover:shadow-[inset_8px_0_0_var(--getaway-accent)]",
  secondary:
    "getaway-glass text-getaway-fg shadow-[inset_0_0_0_1px_var(--getaway-line)] hover:bg-getaway-fg hover:text-getaway-bg hover:shadow-[inset_4px_0_0_var(--getaway-accent)]",
  ghost:
    "text-getaway-muted hover:text-getaway-fg hover:shadow-[inset_0_-2px_0_var(--getaway-accent)]",
  danger:
    "bg-getaway-danger text-getaway-danger-fg shadow-[inset_4px_0_0_var(--getaway-text-stroke)] hover:shadow-[inset_8px_0_0_var(--getaway-text-stroke)]",
};

const sizeClasses: Record<GetawayButtonSize, string> = {
  sm: "h-8 gap-2 px-3 text-xs",
  md: "h-10 gap-2.5 px-4 text-sm",
  lg: "h-12 gap-3 px-6 text-base",
  icon: "size-10 text-sm",
};

/**
 * A HUD menu action. Primary reads like the highlighted row of a pause menu: inverted,
 * with a neon stripe that widens on hover. Pass `hint` to prefix a keycap prompt.
 */
function GetawayButton({
  className,
  variant = "primary",
  size = "md",
  hint,
  type = "button",
  children,
  ...props
}: GetawayButtonProps) {
  return (
    <button
      type={type}
      data-slot="getaway-button"
      data-variant={variant}
      data-getaway-motion=""
      className={cn(
        "group/button inline-flex shrink-0 items-center justify-center getaway-caps leading-none whitespace-nowrap transition-[box-shadow,background-color,color] duration-150 ease-out select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-getaway-focus",
        "disabled:pointer-events-none disabled:opacity-40",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {hint ? (
        <kbd
          aria-hidden="true"
          className="grid h-[1.6em] min-w-[1.6em] place-items-center rounded-[3px] border border-current px-1 font-getaway-body text-[0.85em] leading-none font-bold tracking-normal"
        >
          {hint}
        </kbd>
      ) : null}
      {children}
    </button>
  );
}

export {
  GetawayButton,
  type GetawayButtonProps,
  type GetawayButtonSize,
  type GetawayButtonVariant,
};
