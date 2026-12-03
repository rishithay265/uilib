"use client";

import {
  GetawayField,
  GetawayFieldDescription,
  GetawayFieldError,
  GetawayFieldLabel,
  GetawayInput,
  GetawayTextarea,
} from "./getaway-field";

export function Preview() {
  return (
    <form
      className="grid w-full gap-5 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 px-[max(2rem,calc((100%-36rem)/2))] font-getaway-body text-getaway-fg"
      onSubmit={(event) => event.preventDefault()}
    >
      <GetawayField>
        <GetawayFieldLabel>Plate number</GetawayFieldLabel>
        <GetawayInput placeholder="8BALL88" />
        <GetawayFieldDescription>Custom plates cost $500.</GetawayFieldDescription>
      </GetawayField>
      <GetawayField invalid>
        <GetawayFieldLabel>Crew name</GetawayFieldLabel>
        <GetawayInput defaultValue="The Lost" />
        <GetawayFieldError match>Name already registered in this city</GetawayFieldError>
      </GetawayField>
      <GetawayField>
        <GetawayFieldLabel>Message to crew</GetawayFieldLabel>
        <GetawayTextarea placeholder="Meet at the docks at midnight." />
      </GetawayField>
    </form>
  );
}
