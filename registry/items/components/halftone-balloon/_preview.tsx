"use client";

import { HalftoneBalloon } from "./halftone-balloon";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-10 rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <div className="grid w-full max-w-2xl gap-x-10 gap-y-24 py-6 sm:grid-cols-2">
        <HalftoneBalloon speaker="Courier" className="justify-self-start">
          Nobody told me the package was ticking!
        </HalftoneBalloon>
        <HalftoneBalloon
          variant="thought"
          tail="bottom-right"
          speaker="Courier, thinking"
          className="justify-self-end"
        >
          Maybe it's just a very loud clock…
        </HalftoneBalloon>
        <HalftoneBalloon
          variant="shout"
          tail="top-left"
          speaker="Courier"
          className="justify-self-start"
        >
          Get down!
        </HalftoneBalloon>
        <HalftoneBalloon
          variant="whisper"
          tail="top-right"
          speaker="Stranger"
          className="justify-self-end"
        >
          psst… the back door is open.
        </HalftoneBalloon>
      </div>
    </div>
  );
}
