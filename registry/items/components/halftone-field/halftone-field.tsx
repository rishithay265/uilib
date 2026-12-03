"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "cn";
import * as React from "react";

function HalftoneField({ className, ...props }: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="halftone-field"
      className={cn("flex flex-col gap-2 font-halftone-body text-halftone-fg", className)}
      {...props}
    />
  );
}

function HalftoneFieldLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="halftone-field-label"
      className={cn("halftone-lettering text-sm font-bold", className)}
      {...props}
    />
  );
}

const frameClasses =
  "halftone-drop block w-full rounded-[10px_4px_9px_5px] border-3 border-halftone-line [--halftone-drop:0px] [--halftone-fill:var(--halftone-surface)] before:opacity-0 has-[:focus-visible]:[--halftone-drop:6px] has-[:focus-visible]:before:opacity-100 has-[[data-invalid]]:border-halftone-danger has-[:disabled]:opacity-50";

const controlClasses =
  "w-full bg-transparent px-3.5 font-halftone-body text-base text-halftone-fg outline-none placeholder:text-halftone-muted disabled:cursor-not-allowed";

/** A text input drawn as an inked balloon; focus lifts it off the page on a dot shadow. */
function HalftoneInput({ className, ...props }: FieldPrimitive.Control.Props) {
  return (
    <span data-slot="halftone-input-frame" data-halftone-motion="" className={frameClasses}>
      <FieldPrimitive.Control
        data-slot="halftone-input"
        className={cn(controlClasses, "h-11", className)}
        {...props}
      />
    </span>
  );
}

function HalftoneTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span data-slot="halftone-textarea-frame" data-halftone-motion="" className={frameClasses}>
      <FieldPrimitive.Control
        data-slot="halftone-textarea"
        render={
          <textarea
            className={cn(controlClasses, "min-h-24 resize-y py-2.5", className)}
            {...props}
          />
        }
      />
    </span>
  );
}

function HalftoneFieldDescription({ className, ...props }: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="halftone-field-description"
      className={cn("text-xs text-halftone-muted", className)}
      {...props}
    />
  );
}

function HalftoneFieldError({ className, ...props }: FieldPrimitive.Error.Props) {
  return (
    <FieldPrimitive.Error
      data-slot="halftone-field-error"
      className={cn(
        "flex items-center gap-1.5 halftone-lettering text-xs font-bold text-halftone-danger before:inline-grid before:size-4 before:place-items-center before:rounded-full before:bg-halftone-danger before:text-[0.7rem] before:text-halftone-danger-fg before:content-['!']",
        className,
      )}
      {...props}
    />
  );
}

export {
  HalftoneField,
  HalftoneFieldDescription,
  HalftoneFieldError,
  HalftoneFieldLabel,
  HalftoneInput,
  HalftoneTextarea,
};
