"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import * as React from "react";

type GetawayProgressTone = "health" | "armor" | "accent" | "cash" | "danger";

type GetawayProgressProps = ProgressPrimitive.Root.Props & {
  label?: React.ReactNode;
  showValue?: boolean;
  tone?: GetawayProgressTone;
  /** Number of segments the bar is cut into. Set `1` for a solid bar. */
  segments?: number;
};

const toneClasses: Record<GetawayProgressTone, string> = {
  health: "bg-getaway-health",
  armor: "bg-getaway-armor",
  accent: "bg-getaway-accent",
  cash: "bg-getaway-cash",
  danger: "bg-getaway-danger",
};

/** A segmented HUD vitals bar: a thin glass track cut into cells, with a headline readout. */
function GetawayProgress({
  className,
  label,
  showValue = true,
  tone = "health",
  segments = 10,
  ...props
}: GetawayProgressProps) {
  const cut = segments > 1 ? `calc(100% / ${segments})` : undefined;

  return (
    <ProgressPrimitive.Root
      data-slot="getaway-progress"
      className={cn("flex w-full flex-col gap-1.5 font-getaway-body text-getaway-fg", className)}
      {...props}
    >
      {label || showValue ? (
        <div className="flex items-baseline justify-between gap-3">
          {label ? (
            <ProgressPrimitive.Label className="getaway-caps text-xs text-getaway-muted">
              {label}
            </ProgressPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <ProgressPrimitive.Value className="font-getaway-display text-lg leading-none tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <ProgressPrimitive.Track
        data-slot="getaway-progress-track"
        className="relative h-2.5 overflow-hidden bg-getaway-fg/12"
        style={
          cut
            ? {
                maskImage: `repeating-linear-gradient(90deg, #000 0 calc(${cut} - 3px), transparent calc(${cut} - 3px) ${cut})`,
              }
            : undefined
        }
      >
        <ProgressPrimitive.Indicator
          data-slot="getaway-progress-indicator"
          data-getaway-motion=""
          className={cn(
            "h-full shadow-[0_0_12px_-2px_currentColor] transition-[width] duration-300 ease-out",
            toneClasses[tone],
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export { GetawayProgress, type GetawayProgressProps, type GetawayProgressTone };
