"use client";

import * as React from "react";

import { GetawayButton } from "../getaway-button/getaway-button";
import { GetawayCashCounter } from "./getaway-cash-counter";

export function Preview() {
  const [cash, setCash] = React.useState(48_250);

  return (
    <div className="relative flex w-full flex-col items-center gap-8 overflow-hidden rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayCashCounter value={cash} className="mt-6" />
      <div className="flex gap-3">
        <GetawayButton size="sm" onClick={() => setCash((value) => value + 1_250)}>
          Payday
        </GetawayButton>
        <GetawayButton
          size="sm"
          variant="secondary"
          onClick={() => setCash((value) => value - 900)}
        >
          Fine
        </GetawayButton>
      </div>
    </div>
  );
}
