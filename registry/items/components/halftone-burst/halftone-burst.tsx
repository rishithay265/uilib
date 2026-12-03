import { cn } from "cn";
import * as React from "react";

type HalftoneBurstTone = "yellow" | "red" | "blue" | "paper";

type HalftoneBurstProps = React.ComponentProps<"div"> & {
  tone?: HalftoneBurstTone;
  /** Number of spikes, 8 to 24. */
  points?: number;
  /** Tilt of the lettering in degrees. */
  tilt?: number;
};

const toneClasses: Record<HalftoneBurstTone, { fill: string; text: string }> = {
  yellow: { fill: "bg-halftone-yellow", text: "text-halftone-caption-fg" },
  red: { fill: "bg-halftone-accent", text: "text-halftone-accent-fg" },
  blue: { fill: "bg-halftone-accent-2", text: "text-halftone-accent-2-fg" },
  paper: { fill: "bg-halftone-surface", text: "text-halftone-fg" },
};

const wobble = [1, 0.86, 0.97, 0.9, 1.04, 0.88, 0.95];

/** A clip-path starburst in percentages, so it scales with the element in both axes. */
function starPolygon(points: number) {
  const count = Math.min(24, Math.max(8, Math.round(points))) * 2;
  const vertices = Array.from({ length: count }, (_, index) => {
    const outer = index % 2 === 0;
    const radius = (outer ? 50 : 34) * (outer ? (wobble[index % wobble.length] ?? 1) : 1);
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * radius;
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  });
  return `polygon(${vertices.join(",")})`;
}

/**
 * A sound-effect starburst: an inked spiky outline over a dotted drop shadow, with lettering
 * that keeps its plate misregistration. Text stays real text for screen readers.
 */
function HalftoneBurst({
  className,
  tone = "yellow",
  points = 14,
  tilt = -8,
  style,
  children,
  ...props
}: HalftoneBurstProps) {
  const clipPath = starPolygon(points);
  const tones = toneClasses[tone];

  return (
    <div
      data-slot="halftone-burst"
      data-tone={tone}
      data-halftone-motion=""
      className={cn(
        "relative isolate inline-grid aspect-[5/4] w-56 place-items-center motion-safe:animate-[halftone-pop_420ms_cubic-bezier(.3,1.6,.5,1)_both]",
        className,
      )}
      style={style}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-x-[6px] translate-y-[7px] halftone-dots [--halftone-dot-pitch:6px]"
        style={{ clipPath }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-halftone-line"
        style={{ clipPath }}
      />
      <span
        aria-hidden="true"
        className={cn("absolute inset-[5px] -z-10", tones.fill)}
        style={{ clipPath }}
      />
      <span
        className={cn(
          "px-[18%] text-center font-halftone-display text-4xl leading-[0.9] tracking-[0.03em] uppercase halftone-misprint",
          tones.text,
        )}
        style={{ rotate: `${tilt}deg` }}
      >
        {children}
      </span>
    </div>
  );
}

export { HalftoneBurst, type HalftoneBurstProps, type HalftoneBurstTone };
