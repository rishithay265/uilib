"use client";

import { GetawayAlert } from "./getaway-alert";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-start gap-3 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayAlert title="Lou" avatar="LZ" meta="now">
        Car's out back. Keys under the mat. Don't be late.
      </GetawayAlert>
      <GetawayAlert variant="success" title="Harbor Savings" meta="2m">
        Deposit received: $12,000.
      </GetawayAlert>
      <GetawayAlert variant="danger" role="alert" title="Police scanner" meta="live">
        Units responding to the east docks.
      </GetawayAlert>
    </div>
  );
}
