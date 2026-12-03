"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";

/** A gem setting: a gilt lozenge that holds a cut lapis stone when checked. */
function GrimoireCheckbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="grimoire-checkbox"
      className={cn(
        "group/checkbox relative inline-grid size-6 shrink-0 place-items-center",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grimoire-focus",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute size-[1.05rem] rotate-45 border border-grimoire-gold bg-grimoire-surface-2 shadow-[inset_0_1px_3px_var(--grimoire-shadow)] transition-colors group-data-checked/checkbox:bg-grimoire-surface"
      />
      <CheckboxPrimitive.Indicator
        data-slot="grimoire-checkbox-indicator"
        data-grimoire-motion=""
        className="relative size-2.5 rotate-45 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--grimoire-accent-2)_55%,white),var(--grimoire-accent-2)_55%,color-mix(in_oklab,var(--grimoire-accent-2)_60%,black))] shadow-[0_0_6px_color-mix(in_oklab,var(--grimoire-accent-2)_60%,transparent)] transition-[scale] duration-200 data-indeterminate:h-[3px] data-indeterminate:w-3 data-indeterminate:rotate-0 data-starting-style:scale-0"
      />
    </CheckboxPrimitive.Root>
  );
}

export { GrimoireCheckbox };
