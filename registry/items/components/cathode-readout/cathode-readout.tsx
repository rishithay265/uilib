import { cn } from "cn";
import * as React from "react";

type CathodeLampState = "ok" | "warn" | "alarm" | "off";

type CathodeLampProps = Omit<React.ComponentProps<"span">, "children"> & {
  state?: CathodeLampState;
  /** Spoken state; defaults to the state name. */
  label?: string;
};

const lampClasses: Record<CathodeLampState, string> = {
  ok: "before:bg-cathode-fg before:shadow-[0_0_8px_var(--cathode-glow)]",
  warn: "before:bg-cathode-accent-2 before:shadow-[0_0_8px_var(--cathode-glow)] motion-safe:before:animate-[cathode-blink_1.4s_steps(1)_infinite]",
  alarm:
    "before:bg-cathode-danger before:shadow-[0_0_10px_var(--cathode-danger)] motion-safe:before:animate-[cathode-blink_0.6s_steps(1)_infinite]",
  off: "before:bg-transparent",
};

/**
 * An indicator lamp in a fixed socket, so a blinking lamp never disappears from the layout.
 * Blinking states hold steady under reduced motion.
 */
function CathodeLamp({ className, state = "ok", label, ...props }: CathodeLampProps) {
  return (
    <>
      <span
        aria-hidden="true"
        data-slot="cathode-lamp"
        data-state={state}
        data-cathode-motion=""
        className={cn(
          "relative inline-block size-2.5 shrink-0 shadow-[inset_0_0_0_1px_var(--cathode-line)] before:absolute before:inset-0 before:content-['']",
          lampClasses[state],
          className,
        )}
        {...props}
      />
      <span className="sr-only">{label ?? state}</span>
    </>
  );
}

type CathodeReadoutProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  unit?: React.ReactNode;
  /** Secondary line under the value, e.g. a range or trend. */
  detail?: React.ReactNode;
  state?: CathodeLampState;
};

/**
 * A single instrument cell: a lamp, a channel label, and a large phosphor numeral with its
 * unit. In `alarm` the numeral switches to the alarm ink.
 */
function CathodeReadout({
  className,
  label,
  value,
  unit,
  detail,
  state = "ok",
  ...props
}: CathodeReadoutProps) {
  return (
    <div
      data-slot="cathode-readout"
      data-state={state}
      className={cn(
        "cathode-screen flex min-w-36 flex-col gap-1 border border-cathode-line px-3 py-2.5 font-cathode-body text-cathode-fg",
        className,
      )}
      {...props}
    >
      <div className="relative z-[2] flex items-center gap-2 cathode-label text-sm text-cathode-muted">
        <CathodeLamp state={state} />
        <span>{label}</span>
      </div>
      <p
        className={cn(
          "relative z-[2] font-cathode-display text-5xl leading-none tabular-nums cathode-glow",
          state === "alarm" && "text-cathode-danger",
        )}
      >
        {value}
        {unit ? <span className="ml-1 text-xl text-cathode-muted">{unit}</span> : null}
      </p>
      {detail ? <p className="relative z-[2] text-xs text-cathode-muted">{detail}</p> : null}
    </div>
  );
}

export {
  CathodeLamp,
  CathodeReadout,
  type CathodeLampProps,
  type CathodeLampState,
  type CathodeReadoutProps,
};
