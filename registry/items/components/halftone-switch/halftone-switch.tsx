"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

/**
 * An inked toggle. The track floods with process blue and a dot screen when on;
 * the thumb carries the ON/OFF lettering so state never relies on colour alone.
 */
function HalftoneSwitch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="halftone-switch"
      className={cn(
        "group/switch relative inline-flex h-8 w-[3.6rem] shrink-0 items-center rounded-full border-3 border-halftone-line bg-halftone-surface shadow-[2px_2px_0_0_var(--halftone-line)] transition-colors",
        "data-checked:bg-halftone-accent-2 data-checked:halftone-dots data-checked:[--halftone-dot-color:color-mix(in_oklab,var(--halftone-accent-2-fg)_28%,transparent)] data-checked:[--halftone-dot-pitch:6px]",
        "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-halftone-focus focus-visible:outline-dashed",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="halftone-switch-thumb"
        data-halftone-motion=""
        className={cn(
          "grid size-[1.45rem] translate-x-0.5 place-items-center rounded-full border-3 border-halftone-line bg-halftone-surface font-halftone-display text-[0.55rem] leading-none tracking-wider text-halftone-fg transition-transform duration-150 ease-[cubic-bezier(.3,1.6,.5,1)]",
          "after:content-['OFF'] data-checked:translate-x-[1.72rem] data-checked:bg-halftone-yellow data-checked:text-halftone-caption-fg data-checked:after:content-['ON']",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { HalftoneSwitch };
