"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "cn";
import * as React from "react";

function GetawayField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="getaway-field"
      className={cn(
        "group/field flex flex-col gap-1.5 font-getaway-body text-getaway-fg",
        className,
      )}
      {...props}
    />
  );
}

function GetawayFieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="getaway-field-label"
      className={cn(
        "getaway-caps text-xs text-getaway-muted transition-colors group-focus-within/field:text-getaway-fg",
        className,
      )}
      {...props}
    />
  );
}

const controlClasses =
  "w-full getaway-glass px-3 font-getaway-body text-base font-medium text-getaway-fg shadow-[inset_0_-2px_0_var(--getaway-line-strong)] outline-none transition-shadow placeholder:text-getaway-muted focus-visible:shadow-[inset_0_-2px_0_var(--getaway-accent),inset_3px_0_0_var(--getaway-accent)] data-invalid:shadow-[inset_0_-2px_0_var(--getaway-danger)] disabled:cursor-not-allowed disabled:opacity-40";

/** A HUD text entry: glass well with a hard baseline that turns neon on focus. */
function GetawayInput({ className, ...props }: FieldPrimitive.Control.Props) {
  return (
    <FieldPrimitive.Control
      data-slot="getaway-input"
      className={cn(controlClasses, "h-11", className)}
      {...props}
    />
  );
}

function GetawayTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <FieldPrimitive.Control
      data-slot="getaway-textarea"
      render={
        <textarea
          className={cn(controlClasses, "min-h-24 resize-y py-2.5", className)}
          {...props}
        />
      }
    />
  );
}

function GetawayFieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="getaway-field-description"
      className={cn("text-xs font-medium text-getaway-muted", className)}
      {...props}
    />
  );
}

function GetawayFieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="getaway-field-error"
      className={cn(
        "flex items-center gap-1.5 getaway-caps text-[0.7rem] text-getaway-danger before:size-0 before:border-x-[5px] before:border-b-[9px] before:border-x-transparent before:border-b-current before:content-['']",
        className,
      )}
      {...props}
    />
  );
}

export {
  GetawayField,
  GetawayFieldDescription,
  GetawayFieldError,
  GetawayFieldLabel,
  GetawayInput,
  GetawayTextarea,
};
