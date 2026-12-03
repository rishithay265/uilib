"use client";

import { CathodeBadge } from "../cathode-badge/cathode-badge";
import { CathodeButton } from "../cathode-button/cathode-button";
import {
  CathodeCard,
  CathodeCardContent,
  CathodeCardDescription,
  CathodeCardFooter,
  CathodeCardHeader,
  CathodeCardTitle,
} from "./cathode-card";

const readings = [
  ["O2", "21.4%"],
  ["CO2", "0.04%"],
  ["TEMP", "19.2°C"],
  ["PRESS", "101.3 kPa"],
] as const;

export function Preview() {
  return (
    <div className="grid w-full gap-8 bg-cathode-bg p-8 font-cathode-body text-cathode-fg sm:grid-cols-2">
      <CathodeCard>
        <CathodeCardTitle>Life support</CathodeCardTitle>
        <CathodeCardHeader>
          <CathodeCardDescription>Deck C, compartment 4</CathodeCardDescription>
        </CathodeCardHeader>
        <CathodeCardContent>
          <dl className="grid gap-y-1">
            {readings.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <dt className="text-cathode-muted">{label}</dt>
                <dd className="tabular-nums cathode-glow">{value}</dd>
              </div>
            ))}
          </dl>
        </CathodeCardContent>
        <CathodeCardFooter>
          <CathodeButton size="sm">Vent</CathodeButton>
          <CathodeButton size="sm" variant="secondary">
            Log
          </CathodeButton>
        </CathodeCardFooter>
      </CathodeCard>
      <CathodeCard>
        <CathodeCardTitle>Crew</CathodeCardTitle>
        <CathodeCardContent className="flex flex-col gap-2">
          {(
            [
              ["OKAFOR, N.", "Bridge", "on"],
              ["VANCE, T.", "Med bay", "blink"],
              ["ABARA, D.", "Engineering", "on"],
            ] as const
          ).map(([name, place, lamp]) => (
            <div key={name} className="flex items-center justify-between gap-3">
              <span>{name}</span>
              <CathodeBadge variant={lamp === "blink" ? "danger" : "outline"} lamp={lamp}>
                {place}
              </CathodeBadge>
            </div>
          ))}
        </CathodeCardContent>
      </CathodeCard>
    </div>
  );
}
