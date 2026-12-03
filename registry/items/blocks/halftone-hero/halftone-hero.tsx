import { cn } from "cn";
import * as React from "react";

import { HalftoneBadge } from "../../components/halftone-badge/halftone-badge";
import { HalftoneBalloon } from "../../components/halftone-balloon/halftone-balloon";
import { HalftoneBurst } from "../../components/halftone-burst/halftone-burst";
import { HalftoneButton } from "../../components/halftone-button/halftone-button";

type HalftoneHeroProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** Masthead across the top of the cover. */
  masthead?: React.ReactNode;
  issue?: React.ReactNode;
  title?: React.ReactNode;
  /** Narration under the title, set in a caption box. */
  caption?: React.ReactNode;
  /** A line spoken from the cover. */
  quote?: React.ReactNode;
  /** Text inside the corner starburst. */
  burst?: React.ReactNode;
  /** Calls to action, usually two `HalftoneButton`s. */
  actions?: React.ReactNode;
};

const defaultActions = (
  <>
    <HalftoneButton size="lg">Get started</HalftoneButton>
    <HalftoneButton size="lg" variant="secondary">
      Read the docs
    </HalftoneButton>
  </>
);

/**
 * A landing-page hero laid out as a comic cover: masthead strip, issue box, a misprinted
 * splash title over speed lines, a narration caption, a speech balloon and a corner burst.
 */
function HalftoneHero({
  className,
  masthead = "Inkwell Interfaces",
  issue = "No. 01",
  title = "Ship it with a bang",
  caption = "In a world of grey dashboards, one design system dared to print in four colours…",
  quote = "Every component inked, lettered and accessible!",
  burst = "New!",
  actions = defaultActions,
  ...props
}: HalftoneHeroProps) {
  return (
    <section
      data-slot="halftone-hero"
      className={cn(
        "relative isolate overflow-hidden border-3 border-halftone-line bg-halftone-surface font-halftone-body text-halftone-fg",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-[-40%] -z-20 halftone-speedlines opacity-[0.13]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 halftone-dots [mask-image:linear-gradient(to_top,black,transparent)] [--halftone-dot-color:color-mix(in_oklab,var(--halftone-accent)_30%,transparent)] [--halftone-dot-pitch:10px]"
      />

      <header className="flex items-stretch border-b-3 border-halftone-line bg-halftone-accent text-halftone-accent-fg">
        <p className="flex-1 px-5 py-2 font-halftone-display text-2xl tracking-[0.06em] uppercase sm:text-3xl">
          {masthead}
        </p>
        <p className="grid place-items-center border-l-3 border-halftone-line bg-halftone-caption px-4 text-center halftone-lettering text-xs leading-tight font-bold text-halftone-caption-fg">
          {issue}
        </p>
      </header>

      <div className="grid gap-10 px-6 pt-10 pb-14 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="flex flex-col items-start gap-6">
          <HalftoneBadge variant="secondary">Four-colour UI kit</HalftoneBadge>
          <h1 className="font-halftone-display text-6xl leading-[0.88] tracking-[0.02em] uppercase halftone-misprint sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="max-w-md border-3 border-halftone-line bg-halftone-caption px-3 py-2 halftone-lettering text-sm font-bold text-halftone-caption-fg">
            {caption}
          </p>
          <div className="flex flex-wrap gap-4">{actions}</div>
        </div>

        <div className="relative flex min-h-72 flex-col items-center justify-center gap-12">
          <HalftoneBurst className="w-64 sm:w-72" points={16} tilt={-10}>
            {burst}
          </HalftoneBurst>
          <HalftoneBalloon tail="top-right" className="max-w-[16rem] -rotate-2 self-start">
            {quote}
          </HalftoneBalloon>
        </div>
      </div>
    </section>
  );
}

export { HalftoneHero, type HalftoneHeroProps };
