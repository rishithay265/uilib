import { cn } from "cn";
import * as React from "react";

type GetawayAlertVariant = "default" | "danger" | "success";

type GetawayAlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: GetawayAlertVariant;
  /** Sender line in caps, e.g. a contact name or app. */
  title?: React.ReactNode;
  /** Content for the square avatar tile: initials, an emoji or an icon. */
  avatar?: React.ReactNode;
  /** Small right-aligned meta text, e.g. `"now"`. */
  meta?: React.ReactNode;
  role?: "alert" | "status" | "note";
};

const tileClasses: Record<GetawayAlertVariant, string> = {
  default: "bg-getaway-accent-2 text-getaway-accent-2-fg",
  danger: "bg-getaway-danger text-getaway-danger-fg",
  success: "bg-getaway-success text-getaway-success-fg",
};

/** A phone-feed notification that slides in from the left edge, avatar tile first. */
function GetawayAlert({
  className,
  variant = "default",
  title,
  avatar,
  meta,
  role = "status",
  children,
  ...props
}: GetawayAlertProps) {
  return (
    <div
      role={role}
      data-slot="getaway-alert"
      data-variant={variant}
      data-getaway-motion=""
      className={cn(
        "flex w-full max-w-md items-stretch getaway-glass font-getaway-body text-getaway-fg motion-safe:animate-[getaway-slide_260ms_ease-out]",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          "grid w-14 shrink-0 place-items-center font-getaway-display text-xl uppercase",
          tileClasses[variant],
        )}
      >
        {avatar ?? (variant === "danger" ? "!" : variant === "success" ? "✓" : "✉")}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 px-3.5 py-2.5">
        {title || meta ? (
          <div className="flex items-baseline justify-between gap-3">
            {title ? <p className="truncate getaway-caps text-xs">{title}</p> : <span />}
            {meta ? (
              <span className="getaway-caps text-[0.65rem] text-getaway-muted">{meta}</span>
            ) : null}
          </div>
        ) : null}
        <div className="text-sm leading-snug font-medium text-getaway-fg/90">{children}</div>
      </div>
    </div>
  );
}

export { GetawayAlert, type GetawayAlertProps, type GetawayAlertVariant };
