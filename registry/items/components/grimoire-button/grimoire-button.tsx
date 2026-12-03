import { cn } from "cn";
import * as React from "react";

type GrimoireButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type GrimoireButtonSize = "sm" | "md" | "lg" | "icon";

type GrimoireButtonProps = React.ComponentProps<"button"> & {
  variant?: GrimoireButtonVariant;
  size?: GrimoireButtonSize;
};

const variantClasses: Record<GrimoireButtonVariant, string> = {
  primary:
    "bg-grimoire-accent text-grimoire-accent-fg border-grimoire-gold shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_0_0_3px_var(--grimoire-accent),inset_0_0_0_4px_color-mix(in_oklab,var(--grimoire-gold)_70%,transparent)] before:text-grimoire-gold-bright after:text-grimoire-gold-bright hover:motion-safe:animate-[grimoire-ember_1.8s_ease-in-out_infinite]",
  secondary:
    "bg-grimoire-surface-2 text-grimoire-fg border-grimoire-line shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] before:text-grimoire-gold after:text-grimoire-gold hover:border-grimoire-gold hover:bg-grimoire-surface",
  ghost:
    "border-transparent text-grimoire-fg before:opacity-0 after:opacity-0 hover:before:opacity-100 hover:after:opacity-100 hover:text-grimoire-rubric",
  danger:
    "bg-grimoire-danger text-grimoire-danger-fg border-grimoire-gold shadow-[inset_0_0_0_3px_var(--grimoire-danger),inset_0_0_0_4px_color-mix(in_oklab,var(--grimoire-danger-fg)_45%,transparent)] before:text-grimoire-danger-fg after:text-grimoire-danger-fg",
};

const sizeClasses: Record<GrimoireButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-[0.68rem]",
  md: "h-10 gap-2 px-5 text-xs",
  lg: "h-12 gap-2.5 px-7 text-sm",
  icon: "size-10 text-sm before:content-none after:content-none",
};

/**
 * An engraved plaque: bevelled corners, Roman capitals flanked by gilt lozenges, and an ember
 * glow on hover. Bevels use `corner-shape` and fall back to softly rounded corners.
 */
function GrimoireButton({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: GrimoireButtonProps) {
  return (
    <button
      type={type}
      data-slot="grimoire-button"
      data-variant={variant}
      data-grimoire-motion=""
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[8px] border font-grimoire-display leading-none font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-[background-color,border-color,color,box-shadow] duration-200 select-none [corner-shape:bevel]",
        "before:text-[0.55em] before:content-['◆'] after:text-[0.55em] after:content-['◆']",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-grimoire-focus",
        "disabled:pointer-events-none disabled:opacity-45 disabled:grayscale",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}

export {
  GrimoireButton,
  type GrimoireButtonProps,
  type GrimoireButtonSize,
  type GrimoireButtonVariant,
};
