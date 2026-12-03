"use client";

import {
  HalftoneField,
  HalftoneFieldDescription,
  HalftoneFieldError,
  HalftoneFieldLabel,
  HalftoneInput,
  HalftoneTextarea,
} from "./halftone-field";

export function Preview() {
  return (
    <form
      className="grid w-full gap-6 rounded-md bg-halftone-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-halftone-body text-halftone-fg"
      onSubmit={(event) => event.preventDefault()}
    >
      <HalftoneField>
        <HalftoneFieldLabel>Secret identity</HalftoneFieldLabel>
        <HalftoneInput placeholder="Who are you really?" />
        <HalftoneFieldDescription>Only the editor will ever see this.</HalftoneFieldDescription>
      </HalftoneField>
      <HalftoneField invalid>
        <HalftoneFieldLabel>Hero name</HalftoneFieldLabel>
        <HalftoneInput defaultValue="Captain" />
        <HalftoneFieldError match>That name is already taken!</HalftoneFieldError>
      </HalftoneField>
      <HalftoneField>
        <HalftoneFieldLabel>Origin story</HalftoneFieldLabel>
        <HalftoneTextarea placeholder="It all started with a lab accident…" />
      </HalftoneField>
    </form>
  );
}
