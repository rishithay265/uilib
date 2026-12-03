import { cn } from "cn";
import * as React from "react";

type HalftonePanelSpan = 2 | 3 | 4 | 6;
type HalftonePanelTone = "paper" | "dots" | "speedlines" | "night";

/** A comic page: a six-column grid of inked panels separated by white gutters. */
function HalftonePanelGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="halftone-panel-grid"
      className={cn(
        "grid auto-rows-[minmax(9rem,auto)] grid-cols-6 gap-3 border-3 border-halftone-line bg-halftone-surface p-3 text-halftone-fg",
        className,
      )}
      {...props}
    />
  );
}

type HalftonePanelProps = React.ComponentProps<"div"> & {
  /** Columns out of six from the `sm` breakpoint; panels stack full width below it. */
  span?: HalftonePanelSpan;
  rows?: 1 | 2;
  tone?: HalftonePanelTone;
  /** Narration in a yellow caption box pinned to the top-left corner. */
  caption?: React.ReactNode;
};

const spanClasses: Record<HalftonePanelSpan, string> = {
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  6: "sm:col-span-6",
};

const toneClasses: Record<HalftonePanelTone, string> = {
  paper: "bg-halftone-surface",
  dots: "bg-halftone-surface halftone-dots [--halftone-dot-color:color-mix(in_oklab,var(--halftone-dot)_22%,transparent)] [--halftone-dot-pitch:9px]",
  speedlines:
    "bg-halftone-surface before:absolute before:inset-[-50%] before:-z-10 before:opacity-25 before:halftone-speedlines",
  night: "bg-halftone-accent-2 text-halftone-accent-2-fg",
};

function HalftonePanel({
  className,
  span = 3,
  rows = 1,
  tone = "paper",
  caption,
  children,
  ...props
}: HalftonePanelProps) {
  return (
    <div
      data-slot="halftone-panel"
      data-tone={tone}
      className={cn(
        "relative isolate col-span-6 flex flex-col justify-end overflow-hidden border-3 border-halftone-line p-4",
        rows === 2 && "sm:row-span-2",
        spanClasses[span],
        toneClasses[tone],
        caption ? "pt-12" : null,
        className,
      )}
      {...props}
    >
      {caption ? (
        <p className="absolute top-0 left-0 max-w-[85%] border-r-3 border-b-3 border-halftone-line bg-halftone-caption px-2.5 py-1.5 halftone-lettering text-xs font-bold text-halftone-caption-fg">
          {caption}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export {
  HalftonePanel,
  HalftonePanelGrid,
  type HalftonePanelProps,
  type HalftonePanelSpan,
  type HalftonePanelTone,
};
