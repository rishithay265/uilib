"use client";

import {
  HalftoneTabs,
  HalftoneTabsList,
  HalftoneTabsPanel,
  HalftoneTabsTab,
} from "./halftone-tabs";

export function Preview() {
  return (
    <div className="w-full rounded-md bg-halftone-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-halftone-body text-halftone-fg">
      <HalftoneTabs defaultValue="origin">
        <HalftoneTabsList>
          <HalftoneTabsTab value="origin">Origin</HalftoneTabsTab>
          <HalftoneTabsTab value="powers">Powers</HalftoneTabsTab>
          <HalftoneTabsTab value="rivals">Rivals</HalftoneTabsTab>
        </HalftoneTabsList>
        <HalftoneTabsPanel value="origin">
          A night-shift printer caught in a lightning strike, now able to see every colour as four.
        </HalftoneTabsPanel>
        <HalftoneTabsPanel value="powers">
          Splits light into cyan, magenta, yellow and key. Can disappear into any dot screen.
        </HalftoneTabsPanel>
        <HalftoneTabsPanel value="rivals">
          The Misregister, who knocks every plate a millimetre out of true.
        </HalftoneTabsPanel>
      </HalftoneTabs>
    </div>
  );
}
