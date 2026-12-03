"use client";

import {
  CathodeField,
  CathodeFieldDescription,
  CathodeFieldError,
  CathodeFieldLabel,
  CathodeInput,
  CathodeTextarea,
} from "./cathode-field";

export function Preview() {
  return (
    <form
      className="grid w-full gap-6 bg-cathode-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-cathode-body text-cathode-fg"
      onSubmit={(event) => event.preventDefault()}
    >
      <CathodeField>
        <CathodeFieldLabel>User.ID</CathodeFieldLabel>
        <CathodeInput placeholder="hale-07" autoComplete="off" />
        <CathodeFieldDescription>Crew roster designation</CathodeFieldDescription>
      </CathodeField>
      <CathodeField invalid>
        <CathodeFieldLabel>Access.Code</CathodeFieldLabel>
        <CathodeInput type="password" defaultValue="1234" />
        <CathodeFieldError match>Clearance insufficient</CathodeFieldError>
      </CathodeField>
      <CathodeField>
        <CathodeFieldLabel>Log.Entry</CathodeFieldLabel>
        <CathodeTextarea placeholder="Shift log, cargo tug Meridian. All quiet on deck C…" />
      </CathodeField>
    </form>
  );
}
