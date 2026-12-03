import { cn } from "cn";
import * as React from "react";

type HalftoneButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type HalftoneButtonSize = "sm" | "md" | "lg" | "icon";

type HalftoneButtonProps = React.ComponentProps<"button"> & {
  variant?: HalftoneButtonVariant;
  size?: HalftoneButtonSize;
};

const variantClasses: Record<HalftoneButtonVariant, string> = {
  primary:
    "border-halftone-line text-halftone-accent-fg [--halftone-fill:var(--halftone-accent)] hover:[--halftone-fill:color-mix(in_oklab,var(--halftone-accent)_86%,var(--halftone-line))]",
  secondary:
    "border-halftone-line text-halftone-caption-fg [--halftone-fill:var(--halftone-yellow)] hover:[--halftone-fill:color-mix(in_oklab,var(--halftone-yellow)_88%,var(--halftone-line))]",
  ghost:
    "border-transparent text-halftone-fg [--halftone-drop:0px] [--halftone-fill:transparent] before:opacity-0 hover:border-halftone-line hover:[--halftone-drop:5px] hover:[--halftone-fill:var(--halftone-surface)] hover:before:opacity-100",
  danger:
    "border-halftone-line text-halftone-danger-fg [--halftone-fill:var(--halftone-danger)] hover:[--halftone-fill:color-mix(in_oklab,var(--halftone-danger)_86%,var(--halftone-line))]",
};

const sizeClasses: Record<HalftoneButtonSize, string> = {
  sm: "h-9 gap-1.5 px-3.5 text-lg [--halftone-drop:4px]",
  md: "h-11 gap-2 px-5 text-xl",
  lg: "h-14 gap-2.5 px-7 text-[1.65rem] [--halftone-drop:9px]",
  icon: "size-11 text-xl",
};

/**
 * A lettered action plaque. Ink-line border, flat process-ink fill and a dotted drop
 * shadow; pressing it pushes the plaque down onto the page.
 */
function HalftoneButton({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: HalftoneButtonProps) {
  return (
    <button
      type={type}
      data-slot="halftone-button"
      data-variant={variant}
      data-halftone-motion=""
      className={cn(
        "halftone-drop inline-flex shrink-0 items-center justify-center rounded-[7px_3px_8px_2px] border-3 font-halftone-display leading-none tracking-[0.06em] whitespace-nowrap uppercase select-none",
        "transition-[translate,rotate] duration-100 ease-out hover:-rotate-1 active:translate-x-[3px] active:translate-y-[3px] active:rotate-0 active:[--halftone-drop:2px]",
        "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-halftone-focus focus-visible:outline-dashed",
        "disabled:pointer-events-none disabled:opacity-50 disabled:saturate-50",
        "[&_svg]:pointer-events-none [&_svg]:size-[0.9em] [&_svg]:shrink-0",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}

export {
  HalftoneButton,
  type HalftoneButtonProps,
  type HalftoneButtonSize,
  type HalftoneButtonVariant,
};
