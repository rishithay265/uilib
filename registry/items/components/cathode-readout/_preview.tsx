"use client";

import { CathodeLamp, CathodeReadout } from "./cathode-readout";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-6 bg-cathode-bg p-8 font-cathode-body text-cathode-fg">
      <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
        <CathodeReadout label="Core temp" value="612" unit="K" detail="Nominal 580–640" />
        <CathodeReadout label="Fuel" value="18" unit="%" state="warn" detail="Reserve in 2h 10m" />
        <CathodeReadout label="Hull" value="41" unit="%" state="alarm" detail="Breach, deck C" />
      </div>
      <div className="flex items-center gap-5 cathode-label text-cathode-muted">
        {(["ok", "warn", "alarm", "off"] as const).map((state) => (
          <span key={state} className="flex items-center gap-2">
            <CathodeLamp state={state} />
            {state}
          </span>
        ))}
      </div>
    </div>
  );
}
