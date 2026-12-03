import { cn } from "cn";
import * as React from "react";

type GetawayMissionBannerStatus = "complete" | "failed" | "new";

type GetawayMissionBannerProps = Omit<React.ComponentProps<"output">, "title"> & {
  status?: GetawayMissionBannerStatus;
  /** The big line, e.g. "Job complete". */
  title: React.ReactNode;
  /** A small kicker above the title, e.g. the job's name. */
  kicker?: React.ReactNode;
  /** Right-hand payout or penalty, e.g. "+$12,500". */
  reward?: React.ReactNode;
};

const statusClasses: Record<
  GetawayMissionBannerStatus,
  { title: string; rule: string; reward: string }
> = {
  complete: {
    title: "text-getaway-accent",
    rule: "bg-[image:var(--getaway-sunset)]",
    reward: "text-getaway-cash",
  },
  failed: {
    title: "text-getaway-danger",
    rule: "bg-getaway-danger",
    reward: "text-getaway-danger",
  },
  new: {
    title: "text-getaway-accent-2",
    rule: "bg-getaway-accent-2",
    reward: "text-getaway-gold",
  },
};

/**
 * The full-bleed result card that slides in after a job: a kicker, a huge condensed title
 * between sunset rules, and the payout. Rendered as an `output`, a polite status region.
 */
function GetawayMissionBanner({
  className,
  status = "complete",
  title,
  kicker,
  reward,
  children,
  ...props
}: GetawayMissionBannerProps) {
  const tones = statusClasses[status];

  return (
    <output
      data-slot="getaway-mission-banner"
      data-status={status}
      data-getaway-motion=""
      className={cn(
        "relative block w-full overflow-hidden bg-[linear-gradient(90deg,transparent,var(--getaway-glass)_14%,var(--getaway-glass)_86%,transparent)] px-6 py-5 text-center font-getaway-body text-getaway-fg motion-safe:animate-[getaway-slide_380ms_cubic-bezier(.2,.9,.3,1)_both]",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className={cn("absolute inset-x-[12%] top-0 h-[3px]", tones.rule)} />
      <span
        aria-hidden="true"
        className={cn("absolute inset-x-[12%] bottom-0 h-[3px]", tones.rule)}
      />
      {kicker ? (
        <span className="block getaway-caps text-xs text-getaway-muted">{kicker}</span>
      ) : null}
      <span
        className={cn(
          "block font-getaway-display text-5xl leading-[1.05] tracking-[0.02em] uppercase sm:text-6xl",
          tones.title,
        )}
      >
        {title}
      </span>
      {children ? <span className="mt-1 block text-sm text-getaway-muted">{children}</span> : null}
      {reward ? (
        <span
          className={cn(
            "mt-2 block font-getaway-display text-2xl tracking-wide [text-shadow:0.03em_0.05em_0_var(--getaway-text-stroke)]",
            tones.reward,
          )}
        >
          {reward}
        </span>
      ) : null}
    </output>
  );
}

export { GetawayMissionBanner, type GetawayMissionBannerProps, type GetawayMissionBannerStatus };
