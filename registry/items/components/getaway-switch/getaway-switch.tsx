"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

type GetawaySwitchProps = SwitchPrimitive.Root.Props & {
  /** Labels for the two segments. Defaults to `["Off", "On"]`. */
  labels?: [off: string, on: string];
};

/**
 * A settings-menu selector: two segments, the live one inverted. Still a real
 * `role="switch"` underneath, so it toggles with Space and reports its state.
 */
const defaultLabels: [string, string] = ["Off", "On"];

function GetawaySwitch({ className, labels = defaultLabels, ...props }: GetawaySwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="getaway-switch"
      className={cn(
        "group/switch relative inline-grid h-8 shrink-0 grid-cols-2 items-center getaway-glass p-0.5 getaway-caps text-[0.65rem] shadow-[inset_0_0_0_1px_var(--getaway-line)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-getaway-focus",
        "data-disabled:cursor-not-allowed data-disabled:opacity-40",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="getaway-switch-thumb"
        data-getaway-motion=""
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] bg-getaway-fg shadow-[inset_3px_0_0_var(--getaway-accent)] transition-transform duration-150 ease-out data-checked:translate-x-full data-checked:bg-getaway-accent data-checked:shadow-none"
      />
      <span
        aria-hidden="true"
        className="relative z-10 px-2.5 text-center text-getaway-bg transition-colors group-data-checked/switch:text-getaway-muted"
      >
        {labels[0]}
      </span>
      <span
        aria-hidden="true"
        className="relative z-10 px-2.5 text-center text-getaway-muted transition-colors group-data-checked/switch:text-getaway-accent-fg"
      >
        {labels[1]}
      </span>
    </SwitchPrimitive.Root>
  );
}

export { GetawaySwitch, type GetawaySwitchProps };
