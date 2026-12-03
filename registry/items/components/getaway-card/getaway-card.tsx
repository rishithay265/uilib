import { cn } from "cn";
import * as React from "react";

/** A smoked-glass HUD panel with square corners and no border, like a pause-menu column. */
function GetawayCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-card"
      className={cn(
        "flex flex-col overflow-hidden getaway-glass font-getaway-body text-getaway-fg shadow-[0_24px_60px_-30px_rgb(0_0_0/0.6)]",
        className,
      )}
      {...props}
    />
  );
}

type GetawayCardBannerProps = React.ComponentProps<"div"> & {
  /** Brush-script title painted across the banner. */
  title: string;
};

/** The painted header plate: a sunset gradient with a brush-script title in outlined type. */
function GetawayCardBanner({ className, title, children, ...props }: GetawayCardBannerProps) {
  return (
    <div
      data-slot="getaway-card-banner"
      className={cn(
        "relative isolate flex min-h-24 items-center justify-center overflow-hidden getaway-sunset px-6 py-4",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[repeating-linear-gradient(180deg,transparent_0_5px,rgb(0_0_0/0.12)_5px_7px)]"
      />
      <p className="-rotate-3 font-getaway-script text-5xl leading-none text-white getaway-stroke [--getaway-text-stroke:#000]">
        {title}
      </p>
      {children}
    </div>
  );
}

function GetawayCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-card-header"
      className={cn(
        "flex items-center justify-between gap-4 bg-getaway-bg/80 px-4 py-2.5 text-getaway-fg",
        className,
      )}
      {...props}
    />
  );
}

function GetawayCardTitle({ className, children, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="getaway-card-title"
      className={cn("getaway-caps text-sm leading-tight", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

/** Right-aligned counter in the header strip, e.g. `3/8`. */
function GetawayCardMeta({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="getaway-card-meta"
      className={cn("getaway-caps text-xs text-getaway-muted tabular-nums", className)}
      {...props}
    />
  );
}

function GetawayCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="getaway-card-description"
      className={cn("px-4 pt-4 text-sm leading-snug font-medium text-getaway-muted", className)}
      {...props}
    />
  );
}

function GetawayCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-card-content"
      className={cn("px-4 py-4 text-sm font-medium", className)}
      {...props}
    />
  );
}

/** A selectable menu row. Pass `data-active` or use `aria-current` to highlight it. */
function GetawayCardRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-card-row"
      className={cn(
        "flex items-center justify-between gap-4 px-4 py-2 text-sm font-semibold transition-colors",
        "aria-[current=true]:bg-getaway-fg aria-[current=true]:text-getaway-bg data-active:bg-getaway-fg data-active:text-getaway-bg",
        className,
      )}
      {...props}
    />
  );
}

function GetawayCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-card-footer"
      className={cn(
        "flex items-center gap-2 border-t border-getaway-line bg-getaway-bg/40 px-4 py-3",
        className,
      )}
      {...props}
    />
  );
}

export {
  GetawayCard,
  GetawayCardBanner,
  GetawayCardContent,
  GetawayCardDescription,
  GetawayCardFooter,
  GetawayCardHeader,
  GetawayCardMeta,
  GetawayCardRow,
  GetawayCardTitle,
  type GetawayCardBannerProps,
};
