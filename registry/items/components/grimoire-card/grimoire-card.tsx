import { cn } from "cn";
import * as React from "react";

import { GrimoireCorners, GrimoireDivider } from "../grimoire-ornament/grimoire-ornament";

type GrimoireCardProps = React.ComponentProps<"div"> & {
  /** Draws filigree in the four corners. */
  ornate?: boolean;
};

/** A leaf of stained vellum in a gilt double rule, with optional filigree corners. */
function GrimoireCard({ className, ornate = true, children, ...props }: GrimoireCardProps) {
  return (
    <div
      data-slot="grimoire-card"
      className={cn(
        "relative flex flex-col gap-4 grimoire-parchment px-1 py-6 font-grimoire-body text-grimoire-fg grimoire-frame",
        className,
      )}
      {...props}
    >
      {ornate ? <GrimoireCorners /> : null}
      {children}
    </div>
  );
}

function GrimoireCardHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="grimoire-card-header"
      className={cn("flex flex-col items-center gap-1.5 px-7 text-center", className)}
      {...props}
    >
      {children}
      <GrimoireDivider className="mt-2 w-full max-w-56" />
    </div>
  );
}

function GrimoireCardTitle({ className, children, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="grimoire-card-title"
      className={cn(
        "font-grimoire-display text-xl leading-tight font-semibold tracking-[0.08em] grimoire-engrave",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

function GrimoireCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="grimoire-card-description"
      className={cn("text-base leading-snug text-grimoire-muted italic", className)}
      {...props}
    />
  );
}

/** Body copy. Add `grimoire-dropcap` to the first paragraph for a rubricated initial. */
function GrimoireCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="grimoire-card-content"
      className={cn("px-7 text-[1.05rem] leading-relaxed", className)}
      {...props}
    />
  );
}

function GrimoireCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="grimoire-card-footer"
      className={cn("flex items-center justify-center gap-3 px-7 pt-2", className)}
      {...props}
    />
  );
}

export {
  GrimoireCard,
  GrimoireCardContent,
  GrimoireCardDescription,
  GrimoireCardFooter,
  GrimoireCardHeader,
  GrimoireCardTitle,
  type GrimoireCardProps,
};
