"use client";

import { CathodeButton } from "../cathode-button/cathode-button";
import {
  CathodeDialog,
  CathodeDialogClose,
  CathodeDialogContent,
  CathodeDialogDescription,
  CathodeDialogFooter,
  CathodeDialogTitle,
  CathodeDialogTrigger,
} from "./cathode-dialog";

export function Preview() {
  return (
    <div className="grid w-full place-items-center bg-cathode-bg p-8 font-cathode-body text-cathode-fg">
      <CathodeDialog>
        <CathodeDialogTrigger render={<CathodeButton variant="danger" size="lg" />}>
          Self-destruct
        </CathodeDialogTrigger>
        <CathodeDialogContent>
          <CathodeDialogTitle>Override required</CathodeDialogTitle>
          <CathodeDialogDescription>
            Detonation sequence will begin in T-minus 10 minutes. This option cannot be reversed
            after the five-minute mark.
          </CathodeDialogDescription>
          <CathodeDialogFooter>
            <CathodeDialogClose render={<CathodeButton variant="secondary" />}>
              Cancel
            </CathodeDialogClose>
            <CathodeDialogClose render={<CathodeButton />}>Confirm</CathodeDialogClose>
          </CathodeDialogFooter>
        </CathodeDialogContent>
      </CathodeDialog>
    </div>
  );
}
