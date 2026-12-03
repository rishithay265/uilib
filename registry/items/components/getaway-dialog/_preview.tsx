"use client";

import { GetawayButton } from "../getaway-button/getaway-button";
import {
  GetawayDialog,
  GetawayDialogClose,
  GetawayDialogContent,
  GetawayDialogDescription,
  GetawayDialogFooter,
  GetawayDialogTitle,
  GetawayDialogTrigger,
} from "./getaway-dialog";

export function Preview() {
  return (
    <div className="grid w-full place-items-center rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 font-getaway-body text-getaway-fg">
      <GetawayDialog>
        <GetawayDialogTrigger render={<GetawayButton variant="danger" hint="X" />}>
          Quit job
        </GetawayDialogTrigger>
        <GetawayDialogContent>
          <GetawayDialogTitle>Alert</GetawayDialogTitle>
          <GetawayDialogDescription>
            Are you sure you want to quit? Progress since the last checkpoint will be lost and your
            crew keeps the take.
          </GetawayDialogDescription>
          <GetawayDialogFooter>
            <GetawayDialogClose render={<GetawayButton variant="secondary" hint="Esc" />}>
              Cancel
            </GetawayDialogClose>
            <GetawayDialogClose render={<GetawayButton hint="↵" />}>Quit</GetawayDialogClose>
          </GetawayDialogFooter>
        </GetawayDialogContent>
      </GetawayDialog>
    </div>
  );
}
