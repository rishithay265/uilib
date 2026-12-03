"use client";

import { GrimoireBadge } from "../grimoire-badge/grimoire-badge";
import { GrimoireButton } from "../grimoire-button/grimoire-button";
import {
  GrimoireCard,
  GrimoireCardContent,
  GrimoireCardDescription,
  GrimoireCardFooter,
  GrimoireCardHeader,
  GrimoireCardTitle,
} from "./grimoire-card";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <GrimoireCard className="w-full max-w-md">
        <GrimoireCardHeader>
          <GrimoireBadge variant="epic">Epic</GrimoireBadge>
          <GrimoireCardTitle>The Lantern of Ashvale</GrimoireCardTitle>
          <GrimoireCardDescription>Relic, bound to the bearer</GrimoireCardDescription>
        </GrimoireCardHeader>
        <GrimoireCardContent>
          <p className="grimoire-dropcap">
            Wrought in the glassworks below the old abbey, the lantern burns without oil and casts
            no shadow behind its bearer. Spirits of the marsh will not cross its light.
          </p>
        </GrimoireCardContent>
        <GrimoireCardFooter>
          <GrimoireButton size="sm">Equip</GrimoireButton>
          <GrimoireButton size="sm" variant="secondary">
            Inspect
          </GrimoireButton>
        </GrimoireCardFooter>
      </GrimoireCard>
    </div>
  );
}
