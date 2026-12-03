"use client";

import { CathodeBadge } from "./cathode-badge";

export function Preview() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-4 bg-cathode-bg p-8 font-cathode-body text-cathode-fg">
      <CathodeBadge lamp="on">Online</CathodeBadge>
      <CathodeBadge variant="secondary">v2.0.4</CathodeBadge>
      <CathodeBadge variant="outline">Standby</CathodeBadge>
      <CathodeBadge variant="success">Sealed</CathodeBadge>
      <CathodeBadge variant="danger" lamp="blink">
        Breach
      </CathodeBadge>
    </div>
  );
}
