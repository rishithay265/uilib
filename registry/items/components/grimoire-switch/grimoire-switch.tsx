"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

/**
 * A brass lever in an engraved slot. The thumb is a struck coin: a waning moon when off,
 * a full sun when on, so state is legible without colour.
 */
function GrimoireSwitch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="grimoire-switch"
      className={cn(
        "group/switch relative inline-flex h-7 w-13 shrink-0 items-center rounded-full border border-grimoire-line bg-grimoire-surface-2 shadow-[inset_0_2px_5px_var(--grimoire-shadow)] transition-colors duration-200",
        "data-checked:border-grimoire-gold data-checked:bg-grimoire-accent",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-grimoire-focus",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="grimoire-switch-thumb"
        data-grimoire-motion=""
        className="grid size-[1.45rem] translate-x-0.5 place-items-center rounded-full border border-[color-mix(in_oklab,var(--grimoire-gold)_70%,black)] grimoire-gilt text-[0.8rem] leading-none text-[color-mix(in_oklab,var(--grimoire-gold)_35%,black)] shadow-[0_2px_4px_var(--grimoire-shadow),inset_0_1px_0_rgb(255_255_255/0.5)] transition-transform duration-300 ease-[cubic-bezier(.4,1.3,.5,1)] after:content-['☾'] data-checked:translate-x-[1.55rem] data-checked:rotate-[360deg] data-checked:after:content-['☀']"
      />
    </SwitchPrimitive.Root>
  );
}

export { GrimoireSwitch };
