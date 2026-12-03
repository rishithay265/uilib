"use client";

import { CathodeAlert } from "./cathode-alert";

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-3 bg-cathode-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-cathode-body text-cathode-fg">
      <CathodeAlert stamp="03:14:07" title="Course corrected">
        Burn complete. Delta-v nominal.
      </CathodeAlert>
      <CathodeAlert variant="success" stamp="03:14:51" title="Docking clamps">
        Released. Separation confirmed.
      </CathodeAlert>
      <CathodeAlert variant="danger" role="alert" stamp="03:15:22" title="Hull breach">
        Pressure loss on deck C. Bulkheads sealed.
      </CathodeAlert>
    </div>
  );
}
