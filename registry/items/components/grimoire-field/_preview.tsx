"use client";

import {
  GrimoireField,
  GrimoireFieldDescription,
  GrimoireFieldError,
  GrimoireFieldLabel,
  GrimoireInput,
  GrimoireTextarea,
} from "./grimoire-field";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="grid w-full max-w-md gap-6">
        <GrimoireField>
          <GrimoireFieldLabel>Name of the hero</GrimoireFieldLabel>
          <GrimoireInput placeholder="Aldric of the Fens" />
          <GrimoireFieldDescription>
            As it shall be written in the chronicle.
          </GrimoireFieldDescription>
        </GrimoireField>
        <GrimoireField invalid>
          <GrimoireFieldLabel>Sigil word</GrimoireFieldLabel>
          <GrimoireInput defaultValue="ember" />
          <GrimoireFieldError match>The seal does not answer to that word.</GrimoireFieldError>
        </GrimoireField>
        <GrimoireField>
          <GrimoireFieldLabel>Journal entry</GrimoireFieldLabel>
          <GrimoireTextarea placeholder="On the third night we reached the ford…" />
        </GrimoireField>
      </div>
    </div>
  );
}
