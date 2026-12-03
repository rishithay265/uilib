"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import * as React from "react";

type HalftoneProgressProps = ProgressPrimitive.Root.Props & {
  label?: React.ReactNode;
  /** Shows the percentage as a lettered readout beside the label. */
  showValue?: boolean;
  tone?: "accent" | "accent-2" | "success" | "danger";
};

const toneClasses = {
  accent: "bg-halftone-accent",
  "accent-2": "bg-halftone-accent-2",
  success: "bg-halftone-success",
  danger: "bg-halftone-danger",
} as const;

/** A power meter: inked tube, flat ink fill with hatching, and a lettered readout. */
function HalftoneProgress({
  className,
  label,
  showValue = true,
  tone = "accent",
  ...props
}: HalftoneProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="halftone-progress"
      className={cn("flex w-full flex-col gap-1.5 font-halftone-body text-halftone-fg", className)}
      {...props}
    >
      {label || showValue ? (
        <div className="flex items-end justify-between gap-3">
          {label ? (
            <ProgressPrimitive.Label className="halftone-lettering text-sm font-bold">
              {label}
            </ProgressPrimitive.Label>
          ) : (
            <span />
          )}
          {showValue ? (
            <ProgressPrimitive.Value className="font-halftone-display text-xl leading-none tracking-wider tabular-nums" />
          ) : null}
        </div>
      ) : null}
      <ProgressPrimitive.Track
        data-slot="halftone-progress-track"
        className="relative h-5 overflow-hidden rounded-[3px_6px_3px_5px] border-3 border-halftone-line bg-halftone-surface halftone-dots shadow-[3px_3px_0_0_var(--halftone-line)] [--halftone-dot-color:color-mix(in_oklab,var(--halftone-line)_18%,transparent)] [--halftone-dot-pitch:5px]"
      >
        <ProgressPrimitive.Indicator
          data-slot="halftone-progress-indicator"
          data-halftone-motion=""
          className={cn(
            "h-full border-r-3 border-halftone-line bg-[repeating-linear-gradient(-55deg,transparent_0_7px,color-mix(in_oklab,var(--halftone-line)_22%,transparent)_7px_9px)] transition-[width] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)]",
            toneClasses[tone],
          )}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export { HalftoneProgress, type HalftoneProgressProps };
