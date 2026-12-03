"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import * as React from "react";

function GetawayDialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="getaway-dialog" {...props} />;
}

function GetawayDialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="getaway-dialog-trigger" {...props} />;
}

function GetawayDialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="getaway-dialog-close" {...props} />;
}

/**
 * A letterboxed alert band: the screen dims and a full-width strip slides across the middle,
 * ruled top and bottom in the sunset gradient.
 */
function GetawayDialogContent({ className, children, ...props }: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="getaway-dialog-backdrop"
        data-getaway-motion=""
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Popup
        data-slot="getaway-dialog-content"
        data-getaway-motion=""
        className={cn(
          "fixed inset-x-0 top-1/2 z-50 -translate-y-1/2 bg-getaway-bg/95 font-getaway-body text-getaway-fg outline-none",
          "before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:getaway-sunset before:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:getaway-sunset after:content-['']",
          "transition-[opacity,clip-path] duration-200 ease-out [clip-path:inset(0_0_0_0)] data-ending-style:opacity-0 data-starting-style:[clip-path:inset(50%_0_50%_0)]",
          className,
        )}
        {...props}
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-10 text-center">
          {children}
        </div>
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function GetawayDialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="getaway-dialog-title"
      className={cn(
        "font-getaway-display text-4xl leading-none tracking-wide text-getaway-gold uppercase sm:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

function GetawayDialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="getaway-dialog-description"
      className={cn("max-w-lg text-base leading-snug font-medium text-getaway-fg/85", className)}
      {...props}
    />
  );
}

function GetawayDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="getaway-dialog-footer"
      className={cn("mt-2 flex flex-wrap items-center justify-center gap-3", className)}
      {...props}
    />
  );
}

export {
  GetawayDialog,
  GetawayDialogClose,
  GetawayDialogContent,
  GetawayDialogDescription,
  GetawayDialogFooter,
  GetawayDialogTitle,
  GetawayDialogTrigger,
};
