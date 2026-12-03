"use client";

import { HalftoneButton } from "../halftone-button/halftone-button";
import {
  HalftoneDialog,
  HalftoneDialogClose,
  HalftoneDialogContent,
  HalftoneDialogDescription,
  HalftoneDialogFooter,
  HalftoneDialogTitle,
  HalftoneDialogTrigger,
} from "./halftone-dialog";

export function Preview() {
  return (
    <div className="grid w-full place-items-center rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <HalftoneDialog>
        <HalftoneDialogTrigger render={<HalftoneButton size="lg" />}>
          Turn the page
        </HalftoneDialogTrigger>
        <HalftoneDialogContent>
          <HalftoneDialogTitle>To be continued!</HalftoneDialogTitle>
          <HalftoneDialogDescription>
            Our heroes are trapped in the printing press with no way out. Subscribe to find out what
            happens in next month's thrilling issue.
          </HalftoneDialogDescription>
          <HalftoneDialogFooter>
            <HalftoneDialogClose render={<HalftoneButton variant="ghost" size="sm" />}>
              Maybe later
            </HalftoneDialogClose>
            <HalftoneDialogClose render={<HalftoneButton size="sm" />}>
              Subscribe
            </HalftoneDialogClose>
          </HalftoneDialogFooter>
        </HalftoneDialogContent>
      </HalftoneDialog>
    </div>
  );
}
