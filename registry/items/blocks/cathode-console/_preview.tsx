"use client";

import { CathodeConsole } from "./cathode-console";

export function Preview() {
  return (
    <div className="w-full bg-cathode-bg p-4 sm:p-6">
      <CathodeConsole />
    </div>
  );
}
