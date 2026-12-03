import { cn } from "cn";
import * as React from "react";

type GetawayBlipKind = "objective" | "ally" | "hostile" | "shop";

type GetawayBlip = {
  /** Position in the map square, 0–100 on each axis; 50/50 is the player. */
  x: number;
  y: number;
  kind: GetawayBlipKind;
  label: string;
};

type GetawayMinimapProps = Omit<React.ComponentProps<"div">, "children"> & {
  blips?: GetawayBlip[];
  /** Player heading in degrees, 0 is north. */
  heading?: number;
  /** 0–100. Omit to hide the bar. */
  health?: number;
  /** 0–100. Omit to hide the bar. */
  armor?: number;
  /** Accessible summary; defaults to a description built from the blips. */
  label?: string;
};

const noBlips: GetawayBlip[] = [];

const blipClasses: Record<GetawayBlipKind, string> = {
  objective: "fill-getaway-gold",
  ally: "fill-getaway-accent-2",
  hostile: "fill-getaway-danger",
  shop: "fill-getaway-cash",
};

const streets = [
  "M-5 30 C 20 28, 40 36, 105 32",
  "M-5 70 L 40 66 L 70 72 L 105 64",
  "M28 -5 C 30 30, 24 60, 32 105",
  "M66 -5 L 62 40 L 72 105",
  "M40 66 L 62 40",
];

function Bar({ value, className, label }: { value: number; className: string; label: string }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="h-1.5 flex-1 bg-getaway-line">
      <meter className="sr-only" aria-label={label} min={0} max={100} value={clamped} />
      <div
        aria-hidden="true"
        className={cn("h-full transition-[width] duration-300", className)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

/**
 * A street radar: a north-up map disc with a sweeping scan line, the player arrow at its
 * centre and coloured blips, sitting on health and armor bars. Purely presentational SVG;
 * a visually hidden sentence lists the blips and the bars are meters.
 */
function GetawayMinimap({
  className,
  blips = noBlips,
  heading = 0,
  health,
  armor,
  label,
  ...props
}: GetawayMinimapProps) {
  const summary =
    label ??
    (blips.length > 0
      ? `Map. ${blips.map((blip) => `${blip.label} (${blip.kind})`).join(", ")}.`
      : "Map.");

  return (
    <div
      data-slot="getaway-minimap"
      className={cn("inline-flex w-48 flex-col gap-1.5 font-getaway-body", className)}
      {...props}
    >
      <div className="relative aspect-square overflow-hidden rounded-full border-2 border-getaway-line-strong getaway-glass shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)]">
        <p className="sr-only">{summary}</p>
        <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full">
          <rect x="70" y="74" width="40" height="30" className="fill-getaway-accent-2/20" />
          <rect x="6" y="40" width="16" height="20" rx="2" className="fill-getaway-cash/15" />
          {streets.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              className="stroke-getaway-line-strong/70"
              strokeWidth="3.2"
            />
          ))}
          {streets.map((d) => (
            <path
              key={`c${d}`}
              d={d}
              fill="none"
              className="stroke-getaway-surface"
              strokeWidth="1.6"
            />
          ))}
          <circle
            cx="50"
            cy="50"
            r="24"
            fill="none"
            className="stroke-getaway-line"
            strokeDasharray="1 2"
          />
          {blips.map((blip) => (
            <g key={`${blip.label}${blip.x}${blip.y}`} transform={`translate(${blip.x} ${blip.y})`}>
              {blip.kind === "objective" ? (
                <path
                  d="M0 -4.5 L4 3 L-4 3Z"
                  className={cn(blipClasses[blip.kind], "stroke-getaway-bg")}
                  strokeWidth="0.8"
                />
              ) : (
                <circle
                  r="3"
                  className={cn(blipClasses[blip.kind], "stroke-getaway-bg")}
                  strokeWidth="0.8"
                />
              )}
            </g>
          ))}
          <g transform={`translate(50 50) rotate(${heading})`}>
            <path
              d="M0 -6 L4.5 5 L0 2.5 L-4.5 5Z"
              className="fill-getaway-fg stroke-getaway-bg"
              strokeWidth="1"
            />
          </g>
        </svg>
        <span
          aria-hidden="true"
          data-getaway-motion=""
          className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,color-mix(in_oklab,var(--getaway-accent-2)_32%,transparent),transparent_22%)] motion-safe:animate-[getaway-sweep_4s_linear_infinite] motion-reduce:hidden"
        />
        <span
          aria-hidden="true"
          className="absolute top-1 left-1/2 -translate-x-1/2 getaway-caps text-[0.6rem] text-getaway-fg"
        >
          N
        </span>
      </div>
      {health !== undefined || armor !== undefined ? (
        <div className="flex gap-1 px-3">
          {health !== undefined ? (
            <Bar value={health} label="Health" className="bg-getaway-health" />
          ) : null}
          {armor !== undefined ? (
            <Bar value={armor} label="Armor" className="bg-getaway-armor" />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export { GetawayMinimap, type GetawayBlip, type GetawayBlipKind, type GetawayMinimapProps };
