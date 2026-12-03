import { cn } from "cn";
import * as React from "react";

/**
 * A text-mode window: a double-ruled frame on the phosphor screen (scanlines and bloom in dark
 * mode, green-bar printout paper in light mode) with its title set into the top rule.
 */
function CathodeCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cathode-card"
      className={cn(
        "cathode-screen relative mt-3 flex flex-col gap-4 border-[3px] border-double border-cathode-line pt-6 pb-4 font-cathode-body text-sm text-cathode-fg [&>*]:relative [&>*]:z-[2]",
        className,
      )}
      {...props}
    />
  );
}

function CathodeCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cathode-card-header"
      className={cn(
        // Static so the title anchors to the card's top rule, not to the header.
        "!static flex flex-col gap-1 px-4 [&>*]:relative [&>*]:z-[2]",
        className,
      )}
      {...props}
    />
  );
}

/** Sits in the top rule, framed like `┤ TITLE ├`. */
function CathodeCardTitle({ className, children, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="cathode-card-title"
      className={cn(
        "!absolute -top-[0.85rem] left-3 flex items-center bg-cathode-surface px-1 font-cathode-display text-xl leading-none tracking-[0.14em] uppercase cathode-glow",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="text-cathode-line">
        ┤
      </span>
      <span className="px-1.5">{children}</span>
      <span aria-hidden="true" className="text-cathode-line">
        ├
      </span>
    </h3>
  );
}

function CathodeCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="cathode-card-description"
      className={cn("text-xs leading-relaxed text-cathode-muted before:content-['//_']", className)}
      {...props}
    />
  );
}

function CathodeCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cathode-card-content"
      className={cn("px-4 leading-relaxed", className)}
      {...props}
    />
  );
}

/** A function-key status line along the bottom of the window. */
function CathodeCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cathode-card-footer"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-cathode-line px-4 pt-3",
        className,
      )}
      {...props}
    />
  );
}

export {
  CathodeCard,
  CathodeCardContent,
  CathodeCardDescription,
  CathodeCardFooter,
  CathodeCardHeader,
  CathodeCardTitle,
};
