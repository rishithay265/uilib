"use client";

import { HalftoneBadge } from "./halftone-badge";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-5 rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <HalftoneBadge>New!</HalftoneBadge>
      <HalftoneBadge variant="secondary" tilt="right">
        Variant cover
      </HalftoneBadge>
      <HalftoneBadge variant="outline" tilt="none">
        Vol. 2
      </HalftoneBadge>
      <HalftoneBadge variant="danger">Final issue</HalftoneBadge>
      <HalftoneBadge variant="success" tilt="right">
        Mint condition
      </HalftoneBadge>
    </div>
  );
}
