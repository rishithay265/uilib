"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import * as React from "react";

type GrimoireProgressTone = "health" | "mana" | "stamina" | "experience";

type GrimoireProgressProps = ProgressPrimitive.Root.Props & {
  label?: React.ReactNode;
  showValue?: boolean;
  tone?: GrimoireProgressTone;
};

const toneClasses: Record<GrimoireProgressTone, string> = {
  health: "[--grimoire-vial:var(--grimoire-health)]",
  mana: "[--grimoire-vial:var(--grimoire-mana)]",
  stamina: "[--grimoire-vial:var(--grimoire-stamina)]",
  experience: "[--grimoire-vial:var(--grimoire-gold)]",
};

/**
 * A resource bar: a glass vial in an iron frame with gilt end caps. The liquid carries a
 * highlight so it reads as filled glass rather than a flat bar.
 */
function GrimoireProgress({
  className,
  label,
  showValue = true,
  tone = "health",
  ...props
}: GrimoireProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="grimoire-progress"
      className={cn(
        "flex w-full flex-col gap-1.5 font-grimoire-body text-grimoire-fg",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {label || showValue ? (
        <div className="flex items-baseline justify-between gap-3">
          {label ? (
            <ProgressPrimitive.Label className="font-grimoire-display text-xs font-bold tracking-[0.16em] uppercase">
              {label}
            </ProgressPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <ProgressPrimitive.Value className="font-grimoire-display text-sm font-semibold text-grimoire-muted tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <div className="flex items-center">
        <span
          aria-hidden="true"
          className="z-10 -mr-1.5 size-3.5 rotate-45 border border-[color-mix(in_oklab,var(--grimoire-gold)_70%,black)] grimoire-gilt"
        />
        <ProgressPrimitive.Track
          data-slot="grimoire-progress-track"
          className="relative h-3.5 flex-1 overflow-hidden rounded-full border border-grimoire-line bg-[color-mix(in_oklab,var(--grimoire-fg)_14%,var(--grimoire-surface))] shadow-[inset_0_2px_4px_var(--grimoire-shadow)]"
        >
          <ProgressPrimitive.Indicator
            data-slot="grimoire-progress-indicator"
            data-grimoire-motion=""
            className="h-full rounded-full bg-[linear-gradient(180deg,color-mix(in_oklab,var(--grimoire-vial)_55%,white)_0%,var(--grimoire-vial)_45%,color-mix(in_oklab,var(--grimoire-vial)_70%,black)_100%)] shadow-[0_0_10px_color-mix(in_oklab,var(--grimoire-vial)_55%,transparent)] transition-[width] duration-500 ease-out"
          />
        </ProgressPrimitive.Track>
        <span
          aria-hidden="true"
          className="z-10 -ml-1.5 size-3.5 rotate-45 border border-[color-mix(in_oklab,var(--grimoire-gold)_70%,black)] grimoire-gilt"
        />
      </div>
    </ProgressPrimitive.Root>
  );
}

export { GrimoireProgress, type GrimoireProgressProps, type GrimoireProgressTone };
