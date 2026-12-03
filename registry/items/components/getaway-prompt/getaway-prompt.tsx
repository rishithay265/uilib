import { cn } from "cn";
import * as React from "react";

/** A keycap glyph for control hints. Renders a `kbd`. */
function GetawayKey({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="getaway-key"
      className={cn(
        "inline-grid h-6 min-w-6 place-items-center rounded-[4px] border border-b-[3px] border-getaway-line-strong bg-getaway-fg px-1.5 font-getaway-body text-xs font-bold text-getaway-bg not-italic",
        className,
      )}
      {...props}
    />
  );
}

/** A help card in the corner of the screen: short instructions with inline keycaps. */
function GetawayPrompt({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="note"
      data-slot="getaway-prompt"
      data-getaway-motion=""
      className={cn(
        "flex max-w-xs flex-wrap items-center gap-x-1.5 gap-y-1 border-l-3 border-getaway-accent getaway-glass px-4 py-3 font-getaway-body text-sm leading-relaxed font-medium text-getaway-fg motion-safe:animate-[getaway-slide_260ms_ease-out_both]",
        className,
      )}
      {...props}
    />
  );
}

type GetawayMarkTone = "accent" | "accent-2" | "cash" | "gold";

const markClasses: Record<GetawayMarkTone, string> = {
  accent: "text-getaway-accent",
  "accent-2": "text-getaway-accent-2",
  cash: "text-getaway-cash",
  gold: "text-getaway-gold",
};

/** A coloured keyword inside an objective: a place, a person, a vehicle. */
function GetawayMark({
  className,
  tone = "accent-2",
  ...props
}: React.ComponentProps<"strong"> & { tone?: GetawayMarkTone }) {
  return (
    <strong
      data-slot="getaway-mark"
      className={cn("font-bold", markClasses[tone], className)}
      {...props}
    />
  );
}

/** A subtitle-style objective line, centred low on the screen with a heavy outline. */
function GetawayObjective({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="getaway-objective"
      className={cn(
        "mx-auto max-w-xl text-center font-getaway-body text-xl leading-snug font-semibold text-getaway-fg [text-shadow:0_1px_0_var(--getaway-bg),0_0_8px_var(--getaway-bg),0_0_2px_var(--getaway-bg)]",
        className,
      )}
      {...props}
    />
  );
}

export { GetawayKey, GetawayMark, GetawayObjective, GetawayPrompt, type GetawayMarkTone };
