"use client";

import { CathodeCheckbox } from "./cathode-checkbox";

export function Preview() {
  return (
    <div className="w-full bg-cathode-bg p-8 font-cathode-body text-sm text-cathode-fg">
      <fieldset className="flex flex-col items-start gap-2">
        <legend className="mb-2 cathode-label text-lg text-cathode-muted">
          Pre-flight checklist
        </legend>
        <label className="flex items-center gap-2">
          <CathodeCheckbox defaultChecked />
          Seal airlock
        </label>
        <label className="flex items-center gap-2">
          <CathodeCheckbox indeterminate />
          Wake crew (3/7)
        </label>
        <label className="flex items-center gap-2">
          <CathodeCheckbox />
          Set course for home
        </label>
      </fieldset>
    </div>
  );
}
