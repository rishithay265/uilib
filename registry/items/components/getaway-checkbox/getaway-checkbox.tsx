"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";

/** A square HUD tick box. Checked floods neon pink with a heavy tick. */
function GetawayCheckbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="getaway-checkbox"
      className={cn(
        "inline-grid size-5 shrink-0 place-items-center getaway-glass text-getaway-accent-fg shadow-[inset_0_0_0_2px_var(--getaway-line-strong)] transition-[background-color,box-shadow] duration-100",
        "data-indeterminate:bg-getaway-accent data-indeterminate:shadow-none data-checked:bg-getaway-accent data-checked:shadow-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-getaway-focus",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="getaway-checkbox-indicator"
        className="group/indicator"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5" fill="none">
          <path
            d="M2.5 8.5 6.5 12.5 13.5 3.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="square"
            className="group-data-indeterminate/indicator:hidden"
          />
          <path
            d="M3 8h10"
            stroke="currentColor"
            strokeWidth="2.6"
            className="hidden group-data-indeterminate/indicator:block"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { GetawayCheckbox };
