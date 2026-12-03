"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import * as React from "react";

function HalftoneDialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="halftone-dialog" {...props} />;
}

function HalftoneDialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="halftone-dialog-trigger" {...props} />;
}

function HalftoneDialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="halftone-dialog-close" {...props} />;
}

type HalftoneDialogContentProps = DialogPrimitive.Popup.Props & {
  /** Renders the corner close button. */
  showCloseButton?: boolean;
};

/**
 * A splash panel that slams onto the page over a field of speed lines.
 * Motion is skipped entirely under `prefers-reduced-motion`.
 */
function HalftoneDialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: HalftoneDialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="halftone-dialog-backdrop"
        data-halftone-motion=""
        className="fixed inset-0 z-50 bg-halftone-bg/80 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
      >
        <div className="absolute inset-0 halftone-speedlines opacity-15" />
      </DialogPrimitive.Backdrop>
      <DialogPrimitive.Popup
        data-slot="halftone-dialog-content"
        data-halftone-motion=""
        className={cn(
          "halftone-drop fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-[3px] border-3 border-halftone-line p-6 font-halftone-body text-halftone-fg outline-none [--halftone-drop:10px] [--halftone-fill:var(--halftone-surface)]",
          "transition-[opacity,scale] duration-150 data-ending-style:scale-90 data-ending-style:opacity-0 motion-safe:data-open:animate-[halftone-pop_260ms_cubic-bezier(.3,1.4,.5,1)]",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close
            data-slot="halftone-dialog-close"
            className="absolute -top-4 -right-4 grid size-10 rotate-6 place-items-center rounded-full border-3 border-halftone-line bg-halftone-yellow font-halftone-display text-xl leading-none text-halftone-caption-fg shadow-[3px_3px_0_0_var(--halftone-line)] transition-transform hover:scale-110 hover:rotate-12 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-halftone-focus focus-visible:outline-dashed"
          >
            <span aria-hidden="true">✕</span>
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function HalftoneDialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="halftone-dialog-title"
      className={cn(
        "pr-6 font-halftone-display text-4xl leading-[0.9] tracking-[0.04em] uppercase halftone-misprint",
        className,
      )}
      {...props}
    />
  );
}

function HalftoneDialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="halftone-dialog-description"
      className={cn("text-sm leading-relaxed text-halftone-muted", className)}
      {...props}
    />
  );
}

function HalftoneDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="halftone-dialog-footer"
      className={cn("mt-2 flex flex-wrap items-center justify-end gap-3", className)}
      {...props}
    />
  );
}

export {
  HalftoneDialog,
  HalftoneDialogClose,
  HalftoneDialogContent,
  HalftoneDialogDescription,
  HalftoneDialogFooter,
  HalftoneDialogTitle,
  HalftoneDialogTrigger,
  type HalftoneDialogContentProps,
};
