import { cn } from "cn";
import * as React from "react";

type HalftoneBalloonVariant = "speech" | "thought" | "shout" | "whisper";
type HalftoneBalloonTail = "bottom-left" | "bottom-right" | "top-left" | "top-right" | "none";

type HalftoneBalloonProps = React.ComponentProps<"div"> & {
  variant?: HalftoneBalloonVariant;
  tail?: HalftoneBalloonTail;
  /** Read before the line by screen readers, e.g. "Captain". Not drawn. */
  speaker?: string;
};

const ellipsePoint = (index: number, count: number, rx: number, ry: number) => {
  const angle = (index / count) * Math.PI * 2;
  return [100 + Math.cos(angle) * rx, 60 + Math.sin(angle) * ry] as const;
};

/** Bumps for the thought cloud, laid around an ellipse in a 200×120 box. */
const cloudBumps = Array.from({ length: 11 }, (_, index) => {
  const [cx, cy] = ellipsePoint(index + 0.3, 11, 76, 40);
  return { cx, cy, r: index % 2 === 0 ? 21 : 18 };
});

/** Spike index (of 36, even = spike) that points toward each tail corner. */
const shoutTailSpike: Record<HalftoneBalloonTail, number> = {
  "bottom-right": 4,
  "bottom-left": 14,
  "top-left": 22,
  "top-right": 32,
  none: -1,
};

/**
 * Jagged shout outline: alternating spikes with a little irregularity baked in. The spike
 * nearest the tail corner is drawn long, so the burst points at its speaker.
 */
const shoutPoints = (tail: HalftoneBalloonTail) =>
  Array.from({ length: 36 }, (_, index) => {
    const spike = index % 2 === 0;
    const wobble = [1, 0.93, 1.05, 0.97, 1.02, 0.95][index % 6] ?? 1;
    const reach = index === shoutTailSpike[tail] ? 1.42 : 1;
    const [x, y] = ellipsePoint(
      index,
      36,
      (spike ? 99 : 82) * wobble * reach,
      (spike ? 59 : 46) * wobble * reach,
    );
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

const tailPosition: Record<Exclude<HalftoneBalloonTail, "none">, string> = {
  "bottom-left": "top-[calc(100%-5px)] left-[18%]",
  "bottom-right": "top-[calc(100%-5px)] right-[18%] -scale-x-100",
  "top-left": "bottom-[calc(100%-5px)] left-[18%] -scale-y-100",
  "top-right": "bottom-[calc(100%-5px)] right-[18%] -scale-100",
};

function BalloonTail({
  variant,
  tail,
}: {
  variant: HalftoneBalloonVariant;
  tail: HalftoneBalloonTail;
}) {
  // The shout draws its tail as a long spike in the burst itself.
  if (tail === "none" || variant === "shout") {
    return null;
  }

  if (variant === "thought") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 40 44"
        className={cn("absolute h-11 w-10 overflow-visible", tailPosition[tail])}
      >
        {[
          [14, 12, 7],
          [6, 30, 4.5],
          [1, 41, 2.5],
        ].map(([cx = 0, cy = 0, r = 0]) => (
          <circle
            key={cy}
            cx={cx}
            cy={cy}
            r={r}
            className="fill-halftone-surface stroke-halftone-line"
            strokeWidth="3"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 34 34"
      className={cn("absolute h-9 w-9 overflow-visible", tailPosition[tail])}
    >
      <path
        d={"M2 0 C6 14 4 26 0 34 C12 28 22 16 28 0"}
        className={cn(
          "fill-halftone-surface stroke-halftone-line",
          variant === "whisper" && "[stroke-dasharray:6_5]",
        )}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A lettered word balloon. `speech` is an ink oval, `thought` a cloud trailing bubbles, `shout`
 * a jagged burst and `whisper` a dashed oval. Text stays live and selectable.
 */
function HalftoneBalloon({
  className,
  variant = "speech",
  tail = "bottom-left",
  speaker,
  children,
  ...props
}: HalftoneBalloonProps) {
  const drawn = variant === "thought" || variant === "shout";

  return (
    <div
      data-slot="halftone-balloon"
      data-variant={variant}
      className={cn(
        "relative isolate inline-grid w-fit max-w-xs place-items-center text-center text-halftone-fg",
        variant === "speech" &&
          "rounded-[50%] border-3 border-halftone-line bg-halftone-surface px-9 py-6 halftone-lettering text-sm font-bold",
        variant === "whisper" &&
          "rounded-[50%] border-3 border-dashed border-halftone-line bg-halftone-surface px-9 py-6 font-halftone-body text-sm italic",
        variant === "thought" && "px-12 py-9 halftone-lettering text-sm font-bold",
        variant === "shout" &&
          "px-14 py-10 font-halftone-display text-2xl leading-none tracking-[0.03em] uppercase",
        className,
      )}
      {...props}
    >
      {drawn ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 120"
          preserveAspectRatio="none"
          className="absolute inset-0 -z-10 size-full overflow-visible"
        >
          {variant === "thought" ? (
            <>
              {cloudBumps.map((bump) => (
                <ellipse
                  key={`o${bump.cx}`}
                  cx={bump.cx}
                  cy={bump.cy}
                  rx={bump.r + 2.4}
                  ry={bump.r + 3.4}
                  className="fill-halftone-line"
                />
              ))}
              {cloudBumps.map((bump) => (
                <ellipse
                  key={`i${bump.cx}`}
                  cx={bump.cx}
                  cy={bump.cy}
                  rx={bump.r}
                  ry={bump.r}
                  className="fill-halftone-surface"
                />
              ))}
              <ellipse cx="100" cy="60" rx="78" ry="42" className="fill-halftone-surface" />
            </>
          ) : (
            <polygon
              points={shoutPoints(tail)}
              className="fill-halftone-surface stroke-halftone-line"
              strokeWidth="3"
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      ) : null}
      <BalloonTail variant={variant} tail={tail} />
      <div className="relative">
        {speaker ? <span className="sr-only">{speaker}: </span> : null}
        {children}
      </div>
    </div>
  );
}

export {
  HalftoneBalloon,
  type HalftoneBalloonProps,
  type HalftoneBalloonTail,
  type HalftoneBalloonVariant,
};
