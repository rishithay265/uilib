"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import * as React from "react";

type CathodeProgressProps = ProgressPrimitive.Root.Props & {
  label?: React.ReactNode;
  /** Number of character cells in the bar. */
  cells?: number;
  tone?: "default" | "danger";
};

/**
 * A segmented terminal meter, `[▮▮▮▮▯▯] 064%`. The cells are decorative; the root is a real
 * `progressbar` with its value and label exposed to assistive tech.
 */
function CathodeProgress({
  className,
  label,
  cells = 24,
  tone = "default",
  value,
  min = 0,
  max = 100,
  ...props
}: CathodeProgressProps) {
  const ratio = value === null ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));
  const filled = Math.round(ratio * cells);
  const percent = String(Math.round(ratio * 100)).padStart(3, "0");

  return (
    <ProgressPrimitive.Root
      data-slot="cathode-progress"
      value={value}
      min={min}
      max={max}
      className={cn(
        "flex w-full flex-col gap-1 font-cathode-display text-xl leading-none text-cathode-fg",
        tone === "danger" && "text-cathode-danger",
        className,
      )}
      {...props}
    >
      {label ? (
        <ProgressPrimitive.Label className="cathode-label text-base text-cathode-muted">
          {label}
        </ProgressPrimitive.Label>
      ) : null}
      <div className="flex items-center gap-2 whitespace-pre" aria-hidden="true">
        <span className="text-cathode-line">[</span>
        <span className="flex h-[0.7em] flex-1 gap-[2px] cathode-glow">
          {Array.from({ length: cells }, (_, index) => (
            <span
              key={index}
              className={cn(
                "flex-1 bg-current",
                index >= filled &&
                  "bg-transparent bg-[repeating-linear-gradient(135deg,currentColor_0_1px,transparent_1px_3px)] opacity-40",
              )}
            />
          ))}
        </span>
        <span className="text-cathode-line">]</span>
        <span className="tabular-nums cathode-glow">{value === null ? "---" : percent}%</span>
      </div>
    </ProgressPrimitive.Root>
  );
}

export { CathodeProgress, type CathodeProgressProps };
