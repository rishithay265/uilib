"use client";

import { HalftoneBadge } from "../halftone-badge/halftone-badge";
import { HalftoneButton } from "../halftone-button/halftone-button";
import {
  HalftoneCard,
  HalftoneCardCaption,
  HalftoneCardContent,
  HalftoneCardDescription,
  HalftoneCardFooter,
  HalftoneCardHeader,
  HalftoneCardTitle,
} from "./halftone-card";

export function Preview() {
  return (
    <div className="grid w-full gap-10 rounded-md bg-halftone-bg p-8 pt-12 font-halftone-body text-halftone-fg sm:grid-cols-2">
      <HalftoneCard tilt="left">
        <HalftoneCardCaption>Meanwhile, at headquarters…</HalftoneCardCaption>
        <HalftoneCardHeader>
          <HalftoneCardTitle>Mission briefing</HalftoneCardTitle>
          <HalftoneCardDescription>
            Three agents. One clock. No second chances.
          </HalftoneCardDescription>
        </HalftoneCardHeader>
        <HalftoneCardContent>
          The vault opens at midnight. Your team has eleven minutes to get in, swap the plates and
          get out before the alarm resets.
        </HalftoneCardContent>
        <HalftoneCardFooter>
          <HalftoneButton size="sm">Accept</HalftoneButton>
          <HalftoneButton size="sm" variant="ghost">
            Decline
          </HalftoneButton>
        </HalftoneCardFooter>
      </HalftoneCard>
      <HalftoneCard tilt="right" shaded>
        <HalftoneCardHeader>
          <div className="flex items-start justify-between gap-3">
            <HalftoneCardTitle>Issue #27</HalftoneCardTitle>
            <HalftoneBadge>Hot!</HalftoneBadge>
          </div>
          <HalftoneCardDescription>The one where everything changes.</HalftoneCardDescription>
        </HalftoneCardHeader>
        <HalftoneCardContent className="grid grid-cols-3 gap-3 text-center">
          {[
            ["48", "Pages"],
            ["12", "Panels avg."],
            ["4", "Colours"],
          ].map(([value, label]) => (
            <div key={label} className="border-2 border-halftone-line bg-halftone-surface p-2">
              <p className="font-halftone-display text-3xl leading-none">{value}</p>
              <p className="text-xs text-halftone-muted">{label}</p>
            </div>
          ))}
        </HalftoneCardContent>
      </HalftoneCard>
    </div>
  );
}
