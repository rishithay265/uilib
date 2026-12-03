"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";

/** A character-cell checkbox: `[ ]`, `[X]` or `[-]`, printed in the phosphor face. */
function CathodeCheckbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="cathode-checkbox"
      className={cn(
        "group/checkbox inline-flex h-6 shrink-0 items-center font-cathode-display text-xl leading-none text-cathode-fg",
        "focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-cathode-focus focus-visible:outline-dashed",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="text-cathode-line">
        [
      </span>
      <span className="grid w-[1.2ch] place-items-center">
        <CheckboxPrimitive.Indicator
          data-slot="cathode-checkbox-indicator"
          className="cathode-glow after:content-['X'] data-indeterminate:after:content-['-']"
        />
      </span>
      <span aria-hidden="true" className="text-cathode-line">
        ]
      </span>
    </CheckboxPrimitive.Root>
  );
}

export { CathodeCheckbox };
