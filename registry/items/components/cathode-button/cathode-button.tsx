import { cn } from "cn";
import * as React from "react";

type CathodeButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type CathodeButtonSize = "sm" | "md" | "lg" | "icon";

type CathodeButtonProps = React.ComponentProps<"button"> & {
  variant?: CathodeButtonVariant;
  size?: CathodeButtonSize;
};

const variantClasses: Record<CathodeButtonVariant, string> = {
  primary: "cathode-inverse hover:brightness-110",
  secondary:
    "text-cathode-fg cathode-glow before:content-['['] after:content-[']'] hover:cathode-inverse",
  ghost:
    "text-cathode-muted before:content-['>'] before:opacity-0 hover:text-cathode-fg hover:before:opacity-100 hover:cathode-glow",
  danger:
    "text-cathode-danger shadow-[inset_0_0_0_1px_var(--cathode-danger)] before:content-['!'] hover:bg-cathode-danger hover:text-cathode-danger-fg",
};

const sizeClasses: Record<CathodeButtonSize, string> = {
  sm: "h-8 gap-1.5 px-2.5 text-lg",
  md: "h-10 gap-2 px-3.5 text-xl",
  lg: "h-12 gap-2.5 px-5 text-2xl",
  icon: "size-10 text-xl before:content-none after:content-none",
};

/**
 * A terminal command. Primary is inverse video; secondary is a bracketed command that
 * inverts on hover; ghost reveals a `>` prompt. Everything is drawn in the one phosphor ink.
 */
function CathodeButton({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: CathodeButtonProps) {
  return (
    <button
      type={type}
      data-slot="cathode-button"
      data-variant={variant}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-cathode-display leading-none tracking-[0.12em] whitespace-nowrap uppercase select-none",
        "focus-visible:outline-1 focus-visible:outline-offset-3 focus-visible:outline-cathode-focus focus-visible:outline-dashed",
        "disabled:pointer-events-none disabled:opacity-40 disabled:before:content-['#']",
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
  CathodeButton,
  type CathodeButtonProps,
  type CathodeButtonSize,
  type CathodeButtonVariant,
};
