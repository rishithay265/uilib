"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import * as React from "react";

function CathodeDialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="cathode-dialog" {...props} />;
}

function CathodeDialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="cathode-dialog-trigger" {...props} />;
}

function CathodeDialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="cathode-dialog-close" {...props} />;
}

/**
 * A modal window that powers on like a tube: a bright horizontal line that opens to full
 * height. Under reduced motion it simply appears.
 */
function CathodeDialogContent({ className, children, ...props }: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="cathode-dialog-backdrop"
        data-cathode-motion=""
        className="fixed inset-0 z-50 bg-cathode-bg/85 bg-[repeating-linear-gradient(to_bottom,transparent_0_2px,var(--cathode-scanline)_2px_3px)] transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Popup
        data-slot="cathode-dialog-content"
        data-cathode-motion=""
        className={cn(
          "cathode-screen fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col border-[3px] border-double border-cathode-fg font-cathode-body text-sm text-cathode-fg shadow-[0_0_40px_var(--cathode-bloom)] outline-none [&>*]:relative [&>*]:z-[2]",
          "transition-opacity duration-100 data-ending-style:opacity-0 motion-safe:data-open:animate-[cathode-power-on_420ms_ease-out]",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

/** Inverse-video title bar across the top of the window. */
function CathodeDialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="cathode-dialog-title"
      className={cn(
        "cathode-inverse px-4 py-1.5 font-cathode-display text-2xl leading-none tracking-[0.14em] uppercase",
        className,
      )}
      {...props}
    />
  );
}

function CathodeDialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="cathode-dialog-description"
      className={cn("px-4 pt-4 leading-relaxed text-cathode-fg cathode-glow", className)}
      {...props}
    />
  );
}

function CathodeDialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="cathode-dialog-body" className={cn("px-4 pt-3", className)} {...props} />;
}

function CathodeDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cathode-dialog-footer"
      className={cn("flex flex-wrap items-center justify-end gap-3 px-4 pt-5 pb-4", className)}
      {...props}
    />
  );
}

export {
  CathodeDialog,
  CathodeDialogBody,
  CathodeDialogClose,
  CathodeDialogContent,
  CathodeDialogDescription,
  CathodeDialogFooter,
  CathodeDialogTitle,
  CathodeDialogTrigger,
};
