import { cn } from "cn";
import * as React from "react";

type GrimoireAlertVariant = "default" | "danger" | "success";

type GrimoireAlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: GrimoireAlertVariant;
  title?: React.ReactNode;
  role?: "alert" | "status" | "note";
};

const sigilClasses: Record<GrimoireAlertVariant, { gem: string; mark: string }> = {
  default: { gem: "bg-grimoire-accent-2", mark: "text-grimoire-accent-2-fg" },
  danger: { gem: "bg-grimoire-danger", mark: "text-grimoire-danger-fg" },
  success: { gem: "bg-grimoire-success", mark: "text-grimoire-success-fg" },
};

const sigils: Record<GrimoireAlertVariant, string> = {
  default: "✦",
  danger: "✠",
  success: "❖",
};

const ruleClasses: Record<GrimoireAlertVariant, string> = {
  default: "border-l-grimoire-accent-2",
  danger: "border-l-grimoire-danger",
  success: "border-l-grimoire-success",
};

/** A herald's notice: a sigil set in a gilt lozenge beside a titled message on vellum. */
function GrimoireAlert({
  className,
  variant = "default",
  title,
  role = "status",
  children,
  ...props
}: GrimoireAlertProps) {
  return (
    <div
      role={role}
      data-slot="grimoire-alert"
      data-variant={variant}
      className={cn(
        "flex w-full items-start gap-4 rounded-[4px] border border-l-4 border-grimoire-line grimoire-parchment px-4 py-3.5 font-grimoire-body text-grimoire-fg shadow-[0_8px_20px_-12px_var(--grimoire-shadow)]",
        ruleClasses[variant],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="relative mt-1 grid size-8 shrink-0 place-items-center">
        <span
          className={cn(
            "absolute inset-1 rotate-45 border border-grimoire-gold",
            sigilClasses[variant].gem,
          )}
        />
        <span className={cn("relative text-sm leading-none", sigilClasses[variant].mark)}>
          {sigils[variant]}
        </span>
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        {title ? (
          <p className="font-grimoire-display text-sm font-bold tracking-[0.12em] uppercase">
            {title}
          </p>
        ) : null}
        <div className="text-[1.02rem] leading-snug">{children}</div>
      </div>
    </div>
  );
}

export { GrimoireAlert, type GrimoireAlertProps, type GrimoireAlertVariant };
