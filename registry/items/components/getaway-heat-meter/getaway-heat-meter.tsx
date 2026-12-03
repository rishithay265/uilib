import { cn } from "cn";
import * as React from "react";

type GetawayHeatMeterProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** How much attention you have drawn, from 0 to `max`. */
  level: number;
  max?: number;
  label?: string;
  /** Flashes the lit slats red and blue. Ignored under reduced motion. */
  pursuit?: boolean;
};

/**
 * Police attention as a row of slanted siren slats. A visually hidden `meter` carries the
 * value, so assistive tech reads "Heat, 3 of 5" rather than a row of shapes.
 */
function GetawayHeatMeter({
  className,
  level,
  max = 5,
  label = "Heat",
  pursuit = level > 0,
  ...props
}: GetawayHeatMeterProps) {
  const clamped = Math.min(max, Math.max(0, Math.round(level)));

  return (
    <div
      data-slot="getaway-heat-meter"
      data-level={clamped}
      className={cn("inline-flex items-center gap-3 font-getaway-body text-getaway-fg", className)}
      {...props}
    >
      <span aria-hidden="true" className="getaway-caps text-[0.7rem] text-getaway-muted">
        {label}
      </span>
      <meter
        className="sr-only"
        aria-label={label}
        aria-valuetext={`${clamped} of ${max}`}
        min={0}
        max={max}
        value={clamped}
      />
      <span className="flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: max }, (_, index) => {
          const lit = index < clamped;
          return (
            <span
              key={index}
              data-getaway-motion=""
              className={cn(
                "h-4 w-3 -skew-x-[18deg] border-2",
                lit
                  ? "border-current bg-current text-getaway-siren-red"
                  : "border-getaway-line-strong bg-transparent",
                lit && index % 2 === 1 && "text-getaway-siren-blue",
                lit && pursuit && "motion-safe:animate-[getaway-siren_0.9s_steps(1)_infinite]",
              )}
              style={lit && pursuit ? { animationDelay: `${(index % 2) * -0.45}s` } : undefined}
            />
          );
        })}
      </span>
    </div>
  );
}

export { GetawayHeatMeter, type GetawayHeatMeterProps };
