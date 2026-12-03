"use client";

import { cn } from "cn";
import * as React from "react";

type GetawayCashCounterProps = Omit<React.ComponentProps<"div">, "children"> & {
  value: number;
  /** Symbol drawn before the number. */
  currency?: string;
  /** Count-up length in milliseconds. Skipped when the user prefers reduced motion. */
  duration?: number;
  locale?: string;
  /** Shows the change as a floating "+$250" when the value goes up. */
  showDelta?: boolean;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

/**
 * A bankroll readout in heavy poster numerals that rolls up to each new value. The rolling
 * number is hidden from assistive tech; a polite live region announces the settled amount once.
 */
function GetawayCashCounter({
  className,
  value,
  currency = "$",
  duration = 900,
  locale = "en-US",
  showDelta = true,
  ...props
}: GetawayCashCounterProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = React.useState(value);
  const [delta, setDelta] = React.useState<{ amount: number; key: number } | null>(null);
  const previous = React.useRef(value);

  React.useEffect(() => {
    const from = previous.current;
    previous.current = value;

    if (from === value) {
      return undefined;
    }

    if (value > from) {
      setDelta((current) => ({ amount: value - from, key: (current?.key ?? 0) + 1 }));
    }

    if (reducedMotion || duration <= 0) {
      setDisplay(value);
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reducedMotion]);

  const format = (amount: number) => `${currency}${Math.abs(amount).toLocaleString(locale)}`;

  return (
    <div
      data-slot="getaway-cash-counter"
      className={cn("relative inline-flex flex-col items-end font-getaway-display", className)}
      {...props}
    >
      {showDelta && delta ? (
        <span
          key={delta.key}
          aria-hidden="true"
          data-getaway-motion=""
          className="pointer-events-none absolute -top-6 right-0 text-lg tracking-wide text-getaway-cash opacity-0 [text-shadow:0.03em_0.05em_0_var(--getaway-text-stroke)] motion-safe:animate-[getaway-cash-float_1.6s_ease-out_both] motion-reduce:hidden"
        >
          +{format(delta.amount)}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className="text-4xl leading-none tracking-wide text-getaway-cash tabular-nums [text-shadow:0.03em_0.05em_0_var(--getaway-text-stroke)]"
      >
        {value < 0 ? "-" : ""}
        {format(display)}
      </span>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {value < 0 ? "minus " : ""}
        {format(value)}
      </span>
    </div>
  );
}

export { GetawayCashCounter, type GetawayCashCounterProps };
