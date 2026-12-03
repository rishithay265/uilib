"use client";

import { CathodeProgress } from "./cathode-progress";

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-5 bg-cathode-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-cathode-body text-cathode-fg">
      <CathodeProgress label="Reactor output" value={64} />
      <CathodeProgress label="Fuel reserve" value={92} />
      <CathodeProgress label="Hull integrity" value={18} tone="danger" />
    </div>
  );
}
