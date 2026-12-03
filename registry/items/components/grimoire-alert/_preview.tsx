"use client";

import { GrimoireAlert } from "./grimoire-alert";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="grid w-full max-w-md gap-4">
        <GrimoireAlert title="New quest">The ferryman will speak with you at dusk.</GrimoireAlert>
        <GrimoireAlert variant="success" title="Quest complete">
          The three beacons burn once more. +120 renown.
        </GrimoireAlert>
        <GrimoireAlert variant="danger" title="Cursed item" role="alert">
          The ring tightens. It cannot be removed until the curse is lifted.
        </GrimoireAlert>
      </div>
    </div>
  );
}
