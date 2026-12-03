"use client";

import { GrimoireButton } from "../grimoire-button/grimoire-button";
import {
  GrimoireDialog,
  GrimoireDialogClose,
  GrimoireDialogContent,
  GrimoireDialogDescription,
  GrimoireDialogFooter,
  GrimoireDialogTitle,
  GrimoireDialogTrigger,
} from "./grimoire-dialog";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <GrimoireDialog>
        <GrimoireDialogTrigger render={<GrimoireButton />}>Open the missive</GrimoireDialogTrigger>
        <GrimoireDialogContent>
          <GrimoireDialogTitle>A Summons</GrimoireDialogTitle>
          <GrimoireDialogDescription>
            The council of Ashvale requests your presence at the drowned abbey before the next new
            moon. Come armed, and come alone.
          </GrimoireDialogDescription>
          <GrimoireDialogFooter>
            <GrimoireDialogClose render={<GrimoireButton />}>Accept</GrimoireDialogClose>
            <GrimoireDialogClose render={<GrimoireButton variant="secondary" />}>
              Decline
            </GrimoireDialogClose>
          </GrimoireDialogFooter>
        </GrimoireDialogContent>
      </GrimoireDialog>
    </div>
  );
}
