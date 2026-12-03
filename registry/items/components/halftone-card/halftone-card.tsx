import { cn } from "cn";
import * as React from "react";

type HalftoneCardProps = React.ComponentProps<"div"> & {
  /** Rotates the panel a hair off-square, like a pasted-up page. */
  tilt?: "left" | "right" | "none";
  /** Fills the panel with a dot screen instead of flat paper. */
  shaded?: boolean;
};

const tiltClasses = {
  left: "-rotate-[0.6deg]",
  right: "rotate-[0.7deg]",
  none: "",
} as const;

/** A comic panel: ink border, paper fill, dotted drop shadow. */
function HalftoneCard({ className, tilt = "none", shaded = false, ...props }: HalftoneCardProps) {
  return (
    <div
      data-slot="halftone-card"
      className={cn(
        "halftone-drop flex flex-col gap-4 rounded-[2px] border-3 border-halftone-line py-5 font-halftone-body text-halftone-fg [--halftone-fill:var(--halftone-surface)]",
        shaded &&
          "[background-size:8px_8px] [--halftone-fill-image:radial-gradient(circle_closest-side,color-mix(in_oklab,var(--halftone-cyan)_32%,transparent)_60%,transparent_68%)] after:[background-size:8px_8px]",
        tiltClasses[tilt],
        className,
      )}
      {...props}
    />
  );
}

/** The yellow narration box that hangs off the panel's top-left corner. */
function HalftoneCardCaption({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="halftone-card-caption"
      className={cn(
        "-mt-8 ml-3 w-fit max-w-[85%] border-2 border-halftone-line bg-halftone-caption px-2.5 py-1 halftone-lettering text-xs font-bold text-halftone-caption-fg",
        className,
      )}
      {...props}
    />
  );
}

function HalftoneCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="halftone-card-header"
      className={cn("flex flex-col gap-1.5 px-5", className)}
      {...props}
    />
  );
}

function HalftoneCardTitle({ className, children, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="halftone-card-title"
      className={cn(
        "font-halftone-display text-[1.75rem] leading-[0.95] tracking-[0.04em] uppercase halftone-misprint",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

function HalftoneCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="halftone-card-description"
      className={cn("text-sm leading-snug text-halftone-muted", className)}
      {...props}
    />
  );
}

function HalftoneCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="halftone-card-content" className={cn("px-5 text-sm", className)} {...props} />
  );
}

function HalftoneCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="halftone-card-footer"
      className={cn("flex items-center gap-3 border-t-3 border-halftone-line px-5 pt-4", className)}
      {...props}
    />
  );
}

export {
  HalftoneCard,
  HalftoneCardCaption,
  HalftoneCardContent,
  HalftoneCardDescription,
  HalftoneCardFooter,
  HalftoneCardHeader,
  HalftoneCardTitle,
  type HalftoneCardProps,
};
