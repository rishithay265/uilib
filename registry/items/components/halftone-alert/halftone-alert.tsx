import { cn } from "cn";
import * as React from "react";

type HalftoneAlertVariant = "default" | "danger" | "success";

type HalftoneAlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: HalftoneAlertVariant;
  /** Lettered heading, e.g. "Meanwhile…" or "Warning!". */
  title?: React.ReactNode;
  /** Use `alert` for urgent, interrupting messages; defaults to a polite `status`. */
  role?: "alert" | "status" | "note";
};

const variantClasses: Record<HalftoneAlertVariant, string> = {
  default: "bg-halftone-caption text-halftone-caption-fg",
  danger: "bg-halftone-danger text-halftone-danger-fg",
  success: "bg-halftone-success text-halftone-success-fg",
};

const markClasses: Record<HalftoneAlertVariant, string> = {
  default: "bg-halftone-surface text-halftone-fg",
  danger: "bg-halftone-yellow text-halftone-caption-fg",
  success: "bg-halftone-yellow text-halftone-caption-fg",
};

const marks: Record<HalftoneAlertVariant, string> = {
  default: "…",
  danger: "!",
  success: "★",
};

/** A narration caption box: the voice of the storyteller, boxed in yellow above the action. */
function HalftoneAlert({
  className,
  variant = "default",
  title,
  role = "status",
  children,
  ...props
}: HalftoneAlertProps) {
  return (
    <div
      role={role}
      data-slot="halftone-alert"
      data-variant={variant}
      className={cn(
        "flex w-full gap-3 rounded-[2px] border-3 border-halftone-line p-3.5 pr-4 font-halftone-body shadow-[4px_4px_0_0_var(--halftone-line)]",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-8 shrink-0 -rotate-6 place-items-center rounded-full border-2 border-halftone-line font-halftone-display text-xl leading-none",
          markClasses[variant],
        )}
      >
        {marks[variant]}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        {title ? (
          <p className="font-halftone-display text-xl leading-tight tracking-[0.05em] uppercase">
            {title}
          </p>
        ) : null}
        <div className="halftone-lettering text-sm leading-snug font-semibold normal-case">
          {children}
        </div>
      </div>
    </div>
  );
}

export { HalftoneAlert, type HalftoneAlertProps, type HalftoneAlertVariant };
