"use client";

import { GetawayBadge } from "../getaway-badge/getaway-badge";
import { GetawayButton } from "../getaway-button/getaway-button";
import {
  GetawayCard,
  GetawayCardBanner,
  GetawayCardContent,
  GetawayCardDescription,
  GetawayCardFooter,
  GetawayCardHeader,
  GetawayCardMeta,
  GetawayCardRow,
  GetawayCardTitle,
} from "./getaway-card";

const outfits = [
  ["Night drive", "Owned"],
  ["Beach day", "$420"],
  ["Black tie", "$2,950"],
] as const;

export function Preview() {
  return (
    <div className="grid w-full items-start gap-6 rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg sm:grid-cols-2">
      <GetawayCard>
        <GetawayCardBanner title="Safehouse" />
        <GetawayCardHeader>
          <GetawayCardTitle>Wardrobe</GetawayCardTitle>
          <GetawayCardMeta>1/3</GetawayCardMeta>
        </GetawayCardHeader>
        {outfits.map(([name, price], index) => (
          <GetawayCardRow key={name} data-active={index === 0 ? "" : undefined}>
            {name}
            <span className="tabular-nums">{price}</span>
          </GetawayCardRow>
        ))}
        <GetawayCardFooter>
          <GetawayButton size="sm" hint="↵">
            Select
          </GetawayButton>
          <GetawayButton size="sm" variant="ghost">
            Back
          </GetawayButton>
        </GetawayCardFooter>
      </GetawayCard>
      <GetawayCard>
        <GetawayCardHeader>
          <GetawayCardTitle>The Harbor Job</GetawayCardTitle>
          <GetawayBadge variant="secondary">Setup 2/4</GetawayBadge>
        </GetawayCardHeader>
        <GetawayCardDescription>
          Get a boat, a crew and a buyer before the cargo ship leaves port on Friday.
        </GetawayCardDescription>
        <GetawayCardContent className="grid grid-cols-2 gap-3">
          <div>
            <p className="getaway-caps text-[0.65rem] text-getaway-muted">Potential take</p>
            <p className="font-getaway-display text-3xl text-getaway-cash">$1.2M</p>
          </div>
          <div>
            <p className="getaway-caps text-[0.65rem] text-getaway-muted">Crew cut</p>
            <p className="font-getaway-display text-3xl">35%</p>
          </div>
        </GetawayCardContent>
      </GetawayCard>
    </div>
  );
}
