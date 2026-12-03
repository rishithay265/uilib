"use client";

import { CathodeButton } from "./cathode-button";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-5 bg-cathode-bg p-8 font-cathode-body text-cathode-fg">
      <CathodeButton size="lg">Execute</CathodeButton>
      <CathodeButton variant="secondary">Abort</CathodeButton>
      <CathodeButton variant="ghost">Help</CathodeButton>
      <CathodeButton variant="danger" size="sm">
        Purge
      </CathodeButton>
      <CathodeButton variant="secondary" size="icon" aria-label="Next screen">
        »
      </CathodeButton>
      <CathodeButton disabled>Locked</CathodeButton>
    </div>
  );
}
