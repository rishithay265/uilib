import { cn } from "cn";
import * as React from "react";

import { GetawayCashCounter } from "../../components/getaway-cash-counter/getaway-cash-counter";
import { GetawayHeatMeter } from "../../components/getaway-heat-meter/getaway-heat-meter";
import { type GetawayBlip, GetawayMinimap } from "../../components/getaway-minimap/getaway-minimap";
import { GetawayObjective, GetawayPrompt } from "../../components/getaway-prompt/getaway-prompt";

type GetawayHudProps = Omit<React.ComponentProps<"section">, "children"> & {
  cash: number;
  heat: number;
  time?: string;
  health?: number;
  armor?: number;
  heading?: number;
  blips?: GetawayBlip[];
  /** Help card content for the top-left corner. */
  prompt?: React.ReactNode;
  /** Subtitle line along the bottom. */
  objective?: React.ReactNode;
  /** Centre-screen overlay, usually a `GetawayMissionBanner`. */
  banner?: React.ReactNode;
  /** The scene behind the HUD. Defaults to a dusk skyline. */
  scene?: React.ReactNode;
};

const skyline = [
  [0, 46, 9],
  [8, 62, 7],
  [14, 38, 10],
  [23, 74, 6],
  [28, 54, 9],
  [36, 84, 5],
  [40, 44, 11],
  [50, 66, 8],
  [57, 92, 5],
  [61, 50, 10],
  [70, 70, 7],
  [76, 40, 9],
  [84, 58, 8],
  [91, 46, 9],
] as const;

function DuskScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#1b1035_0%,#5a1d5c_38%,#ff5f6d_68%,#ffc371_100%)]" />
      <div className="absolute bottom-[22%] left-1/2 size-56 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#ffe29a,#ff7a59)] [mask-image:repeating-linear-gradient(to_bottom,black_0_14px,transparent_14px_18px)] opacity-90" />
      {skyline.map(([left, height, width]) => (
        <div
          key={left}
          className="absolute bottom-0 bg-[#0b0814] [background-image:radial-gradient(#ffd27a_1px,transparent_1.5px)] [background-size:9px_12px]"
          style={{ left: `${left}%`, height: `${height}%`, width: `${width}%` }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(7_7_12/0.85),transparent)]" />
    </div>
  );
}

const defaultScene = <DuskScene />;

/**
 * A full in-game heads-up display: help card, clock, bankroll and heat in the top corners,
 * the street radar bottom-left, a subtitle objective and an optional centre banner, over a
 * dusk skyline or your own scene. Text sits on glass so it stays legible over any image.
 */
function GetawayHud({
  className,
  cash,
  heat,
  time = "21:47",
  health = 82,
  armor = 35,
  heading = 0,
  blips,
  prompt,
  objective,
  banner,
  scene = defaultScene,
  ...props
}: GetawayHudProps) {
  return (
    <section
      aria-label="Heads-up display"
      data-slot="getaway-hud"
      className={cn(
        "relative isolate flex min-h-[34rem] flex-col justify-between gap-6 overflow-hidden p-4 font-getaway-body text-getaway-fg sm:p-6",
        className,
      )}
      {...props}
    >
      {scene}
      <div className="flex flex-wrap items-start justify-between gap-4">
        {prompt ? <GetawayPrompt>{prompt}</GetawayPrompt> : <span />}
        <div className="flex flex-col items-end gap-2">
          <p className="getaway-glass px-2 py-0.5 font-getaway-display text-2xl tracking-wider tabular-nums">
            <span className="sr-only">Time </span>
            {time}
          </p>
          <GetawayCashCounter value={cash} />
          <GetawayHeatMeter level={heat} className="getaway-glass px-2 py-1" />
        </div>
      </div>

      {banner ? <div className="-mx-4 sm:-mx-6">{banner}</div> : null}

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
        <GetawayMinimap
          className="shrink-0"
          heading={heading}
          health={health}
          armor={armor}
          blips={blips}
        />
        {objective ? (
          <GetawayObjective className="flex-1 sm:pb-6">{objective}</GetawayObjective>
        ) : null}
      </div>
    </section>
  );
}

export { GetawayHud, type GetawayHudProps };
