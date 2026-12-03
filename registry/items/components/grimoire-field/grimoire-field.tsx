"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "cn";
import * as React from "react";

function GrimoireField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="grimoire-field"
      className={cn("flex flex-col gap-1.5 font-grimoire-body text-grimoire-fg", className)}
      {...props}
    />
  );
}

function GrimoireFieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="grimoire-field-label"
      className={cn(
        "font-grimoire-display text-xs font-bold tracking-[0.16em] uppercase",
        className,
      )}
      {...props}
    />
  );
}

const controlClasses =
  "w-full rounded-[6px] border border-grimoire-line bg-grimoire-surface/70 px-3 font-grimoire-body text-[1.05rem] text-grimoire-fg shadow-[inset_0_2px_6px_var(--grimoire-shadow)] outline-none transition-[border-color,box-shadow] placeholder:text-grimoire-muted placeholder:italic focus-visible:border-grimoire-gold focus-visible:shadow-[inset_0_2px_6px_var(--grimoire-shadow),0_0_0_3px_color-mix(in_oklab,var(--grimoire-gold)_35%,transparent)] data-invalid:border-grimoire-danger disabled:cursor-not-allowed disabled:opacity-50";

/** A sunken writing well on the vellum; focus rings it in gold leaf. */
function GrimoireInput({ className, ...props }: FieldPrimitive.Control.Props) {
  return (
    <FieldPrimitive.Control
      data-slot="grimoire-input"
      className={cn(controlClasses, "h-11", className)}
      {...props}
    />
  );
}

function GrimoireTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <FieldPrimitive.Control
      data-slot="grimoire-textarea"
      render={
        <textarea className={cn(controlClasses, "min-h-24 resize-y py-2", className)} {...props} />
      }
    />
  );
}

function GrimoireFieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="grimoire-field-description"
      className={cn("text-sm text-grimoire-muted italic", className)}
      {...props}
    />
  );
}

function GrimoireFieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="grimoire-field-error"
      className={cn(
        "text-sm text-grimoire-danger italic before:mr-1.5 before:not-italic before:content-['✠']",
        className,
      )}
      {...props}
    />
  );
}

export {
  GrimoireField,
  GrimoireFieldDescription,
  GrimoireFieldError,
  GrimoireFieldLabel,
  GrimoireInput,
  GrimoireTextarea,
};
