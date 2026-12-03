"use client";

import { HalftoneBurst } from "./halftone-burst";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-10 rounded-md bg-halftone-bg p-8 font-halftone-body text-halftone-fg">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <HalftoneBurst>Kra-koom!</HalftoneBurst>
        <HalftoneBurst tone="red" points={18} tilt={6} className="w-48">
          Zzap
        </HalftoneBurst>
        <HalftoneBurst
          tone="blue"
          points={10}
          tilt={-4}
          className="w-40 [&>span:last-child]:text-3xl"
        >
          Fwip
        </HalftoneBurst>
        <HalftoneBurst tone="paper" points={22} className="w-44 [&>span:last-child]:text-3xl">
          Thud
        </HalftoneBurst>
      </div>
    </div>
  );
}
