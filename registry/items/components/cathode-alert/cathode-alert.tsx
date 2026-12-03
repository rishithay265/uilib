import { cn } from "cn";
import * as React from "react";

type CathodeAlertVariant = "default" | "danger" | "success";

type CathodeAlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: CathodeAlertVariant;
  /** The log subject, printed in caps after the severity code. */
  title?: React.ReactNode;
  /** A timestamp or sequence number printed in the left gutter. */
  stamp?: React.ReactNode;
  role?: "alert" | "status" | "note";
};

const codes: Record<CathodeAlertVariant, string> = {
  default: ">>",
  danger: "!!",
  success: "OK",
};

/** A system log entry: gutter stamp, severity code, subject and message. Alarms blink. */
function CathodeAlert({
  className,
  variant = "default",
  title,
  stamp,
  role = "status",
  children,
  ...props
}: CathodeAlertProps) {
  return (
    <div
      role={role}
      data-slot="cathode-alert"
      data-variant={variant}
      className={cn(
        "grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 border-l-2 py-1.5 pr-2 pl-3 font-cathode-body text-sm",
        variant === "danger"
          ? "border-cathode-danger bg-cathode-danger/8 text-cathode-danger"
          : "border-cathode-fg text-cathode-fg",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-cathode-motion=""
        className={cn(
          "font-cathode-display text-xl leading-5",
          variant === "danger"
            ? "cathode-glow motion-safe:animate-[cathode-blink_0.9s_steps(1)_infinite]"
            : variant === "success"
              ? "cathode-inverse px-1"
              : "text-cathode-muted",
        )}
      >
        {codes[variant]}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        {title || stamp ? (
          <p className="flex flex-wrap items-baseline gap-x-3 font-cathode-display text-xl leading-5 tracking-[0.1em] uppercase cathode-glow">
            {stamp ? <span className="text-cathode-muted tabular-nums">{stamp}</span> : null}
            {title}
          </p>
        ) : null}
        <div className={cn("leading-relaxed", variant === "danger" ? "" : "text-cathode-fg/90")}>
          {children}
        </div>
      </div>
    </div>
  );
}

export { CathodeAlert, type CathodeAlertProps, type CathodeAlertVariant };
