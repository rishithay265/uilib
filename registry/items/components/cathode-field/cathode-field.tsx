"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "cn";
import * as React from "react";

function CathodeField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="cathode-field"
      className={cn("flex flex-col gap-1 font-cathode-body text-cathode-fg", className)}
      {...props}
    />
  );
}

/** Printed like a prompt variable: `USER.ID:` */
function CathodeFieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="cathode-field-label"
      className={cn(
        "cathode-label text-lg leading-none cathode-glow after:content-[':']",
        className,
      )}
      {...props}
    />
  );
}

const frameClasses =
  "flex w-full items-baseline gap-2 border-b border-dashed border-cathode-line px-1 transition-colors focus-within:border-solid focus-within:border-cathode-fg has-[[data-invalid]]:border-cathode-danger before:font-cathode-display before:text-xl before:text-cathode-muted before:content-['>'] focus-within:before:text-cathode-fg";

const controlClasses =
  "min-w-0 flex-1 bg-transparent py-1.5 font-cathode-body text-sm text-cathode-fg caret-cathode-fg outline-none [caret-shape:block] placeholder:text-cathode-muted disabled:cursor-not-allowed disabled:opacity-40";

/** A command-line entry: a `>` prompt, a dashed baseline that goes solid on focus, a block caret. */
function CathodeInput({ className, ...props }: FieldPrimitive.Control.Props) {
  return (
    <span data-slot="cathode-input-frame" className={frameClasses}>
      <FieldPrimitive.Control
        data-slot="cathode-input"
        className={cn(controlClasses, className)}
        {...props}
      />
    </span>
  );
}

function CathodeTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span data-slot="cathode-textarea-frame" className={cn(frameClasses, "items-start")}>
      <FieldPrimitive.Control
        data-slot="cathode-textarea"
        render={
          <textarea className={cn(controlClasses, "min-h-24 resize-y", className)} {...props} />
        }
      />
    </span>
  );
}

function CathodeFieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="cathode-field-description"
      className={cn("text-xs text-cathode-muted before:content-['//_']", className)}
      {...props}
    />
  );
}

function CathodeFieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="cathode-field-error"
      className={cn(
        "text-xs font-semibold text-cathode-danger uppercase before:content-['ERR:_']",
        className,
      )}
      {...props}
    />
  );
}

export {
  CathodeField,
  CathodeFieldDescription,
  CathodeFieldError,
  CathodeFieldLabel,
  CathodeInput,
  CathodeTextarea,
};
