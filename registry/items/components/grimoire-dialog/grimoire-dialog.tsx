"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import * as React from "react";

import { GrimoireCorners, GrimoireDivider } from "../grimoire-ornament/grimoire-ornament";

function GrimoireDialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="grimoire-dialog" {...props} />;
}

function GrimoireDialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="grimoire-dialog-trigger" {...props} />;
}

function GrimoireDialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="grimoire-dialog-close" {...props} />;
}

/**
 * A sealed missive: a framed leaf of vellum that unrolls from the top over a candlelit
 * vignette. Under reduced motion it simply fades in.
 */
function GrimoireDialogContent({ className, children, ...props }: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="grimoire-dialog-backdrop"
        data-grimoire-motion=""
        className="fixed inset-0 z-50 bg-[radial-gradient(ellipse_at_center,rgb(20_12_4/0.55),rgb(8_5_2/0.88))] transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Popup
        data-slot="grimoire-dialog-content"
        data-grimoire-motion=""
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 grimoire-parchment px-9 pt-9 pb-8 text-center font-grimoire-body text-grimoire-fg grimoire-frame outline-none",
          "origin-top transition-[opacity,scale,clip-path] duration-300 ease-out [clip-path:inset(0_0_0_0)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:[clip-path:inset(0_0_100%_0)]",
          className,
        )}
        {...props}
      >
        <GrimoireCorners />
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function GrimoireDialogTitle({ className, children, ...props }: DialogPrimitive.Title.Props) {
  return (
    <>
      <DialogPrimitive.Title
        data-slot="grimoire-dialog-title"
        className={cn(
          "font-grimoire-display text-2xl leading-tight font-semibold tracking-[0.06em] grimoire-engrave",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Title>
      <GrimoireDivider className="w-40" />
    </>
  );
}

function GrimoireDialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="grimoire-dialog-description"
      className={cn("text-[1.05rem] leading-relaxed text-grimoire-fg/90", className)}
      {...props}
    />
  );
}

function GrimoireDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="grimoire-dialog-footer"
      className={cn("mt-3 flex flex-wrap items-center justify-center gap-3", className)}
      {...props}
    />
  );
}

export {
  GrimoireDialog,
  GrimoireDialogClose,
  GrimoireDialogContent,
  GrimoireDialogDescription,
  GrimoireDialogFooter,
  GrimoireDialogTitle,
  GrimoireDialogTrigger,
};
