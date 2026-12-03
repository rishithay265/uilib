import { cn } from "cn";
import * as React from "react";

type GrimoireDividerProps = React.ComponentProps<"div"> & {
  /** Optional caption set in small capitals at the centre of the rule. */
  label?: React.ReactNode;
};

function Lozenge() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className="size-2.5 shrink-0 fill-current">
      <path d="M6 0 12 6 6 12 0 6Z" />
    </svg>
  );
}

/**
 * A gilt rule that tapers out from a central lozenge. It is decoration: the artwork is hidden
 * from assistive tech and only the optional label is read.
 */
function GrimoireDivider({ className, label, ...props }: GrimoireDividerProps) {
  return (
    <div
      data-slot="grimoire-divider"
      className={cn("flex items-center gap-3 text-grimoire-gold", className)}
      {...props}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-current to-current" />
      {label ? (
        <>
          <Lozenge />
          <span className="font-grimoire-display text-xs font-semibold tracking-[0.2em] text-grimoire-muted uppercase">
            {label}
          </span>
          <Lozenge />
        </>
      ) : (
        <svg viewBox="0 0 48 12" aria-hidden="true" className="h-3 w-12 shrink-0 fill-current">
          <path d="M24 0 30 6 24 12 18 6Z" />
          <path d="M24 3.2 26.8 6 24 8.8 21.2 6Z" className="fill-grimoire-surface" />
          <circle cx="11" cy="6" r="1.6" />
          <circle cx="37" cy="6" r="1.6" />
          <path d="M2 6h6M40 6h6" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-current to-current" />
    </div>
  );
}

function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("pointer-events-none absolute size-7 text-grimoire-gold", className)}
      fill="none"
      stroke="currentColor"
    >
      <path d="M1.5 30V12.5C1.5 6.4 6.4 1.5 12.5 1.5H30" strokeWidth="1.5" />
      <path d="M6.5 22v-7.5c0-4.4 3.6-8 8-8H22" strokeWidth="0.9" />
      <path d="M12 12c3-3 7-2 7 1.5S15 18 13 16.5" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M1.5 1.5 6 6" strokeWidth="1.5" />
      <circle cx="1.75" cy="1.75" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Four filigree corners for any positioned container. Place it as the first child of a
 * `relative` element; it never captures pointer events.
 */
function GrimoireCorners({ className, inset = 6 }: { className?: string; inset?: number }) {
  const style: React.CSSProperties & Record<"--grimoire-corner-inset", string> = {
    "--grimoire-corner-inset": `${inset}px`,
  };

  return (
    <span aria-hidden="true" data-slot="grimoire-corners" className={className} style={style}>
      <CornerFlourish className="top-(--grimoire-corner-inset) left-(--grimoire-corner-inset)" />
      <CornerFlourish className="top-(--grimoire-corner-inset) right-(--grimoire-corner-inset) -scale-x-100" />
      <CornerFlourish className="bottom-(--grimoire-corner-inset) left-(--grimoire-corner-inset) -scale-y-100" />
      <CornerFlourish className="right-(--grimoire-corner-inset) bottom-(--grimoire-corner-inset) -scale-100" />
    </span>
  );
}

export { GrimoireCorners, GrimoireDivider, type GrimoireDividerProps };
