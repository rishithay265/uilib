"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";

/** A ballot box inked by hand: the check is a brush stroke in hero red that draws itself in. */
function HalftoneCheckbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="halftone-checkbox"
      className={cn(
        "relative inline-grid size-6 shrink-0 place-items-center rounded-[3px_5px_2px_4px] border-3 border-halftone-line bg-halftone-surface shadow-[2px_2px_0_0_var(--halftone-line)]",
        "data-indeterminate:bg-halftone-yellow data-checked:bg-halftone-yellow",
        "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-halftone-focus focus-visible:outline-dashed",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="halftone-checkbox-indicator"
        keepMounted
        className="group/indicator pointer-events-none absolute -inset-1.5 data-unchecked:hidden"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="size-full overflow-visible"
        >
          <path
            data-halftone-motion=""
            d="M5 17.5c3 1.6 5.4 4.4 7.3 8.1C15.6 16.9 21 9.5 28.5 3.5"
            className="stroke-halftone-accent transition-[stroke-dashoffset] duration-200 [stroke-dasharray:40] [stroke-dashoffset:0] group-data-indeterminate/indicator:hidden group-data-starting-style/indicator:[stroke-dashoffset:40]"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 16.5h14"
            className="hidden stroke-halftone-accent group-data-indeterminate/indicator:block"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { HalftoneCheckbox };
