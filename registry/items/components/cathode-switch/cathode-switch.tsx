"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

/**
 * A text-mode toggle: a bracketed slot with a solid block cursor that jumps (no easing, like a
 * character cell) from OFF to ON. The state is always printed beside it.
 */
function CathodeSwitch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="cathode-switch"
      className={cn(
        "group/switch inline-flex h-7 shrink-0 items-center gap-2 font-cathode-display text-xl leading-none tracking-[0.1em] text-cathode-fg",
        "focus-visible:outline-1 focus-visible:outline-offset-3 focus-visible:outline-cathode-focus focus-visible:outline-dashed",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="text-cathode-line">
        [
      </span>
      <span className="relative flex h-4 w-10 items-center">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 border-t border-dotted border-cathode-line"
        />
        <SwitchPrimitive.Thumb
          data-slot="cathode-switch-thumb"
          className="relative h-4 w-4 bg-cathode-muted transition-none data-checked:translate-x-6 data-checked:bg-cathode-fg data-checked:shadow-[0_0_10px_var(--cathode-glow)]"
        />
      </span>
      <span aria-hidden="true" className="text-cathode-line">
        ]
      </span>
      <span
        aria-hidden="true"
        className="min-w-[3ch] whitespace-nowrap text-cathode-muted group-data-checked/switch:text-cathode-fg group-data-checked/switch:cathode-glow after:content-['OFF'] group-data-checked/switch:after:content-['ON']"
      />
    </SwitchPrimitive.Root>
  );
}

export { CathodeSwitch };
