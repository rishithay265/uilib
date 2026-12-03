"use client";

import { CathodeTabs, CathodeTabsList, CathodeTabsPanel, CathodeTabsTab } from "./cathode-tabs";

export function Preview() {
  return (
    <div className="w-full bg-cathode-bg p-8 px-[max(2rem,calc((100%-36rem)/2))] font-cathode-body text-cathode-fg">
      <CathodeTabs defaultValue="status">
        <CathodeTabsList>
          <CathodeTabsTab value="status" fkey="F1">
            Status
          </CathodeTabsTab>
          <CathodeTabsTab value="crew" fkey="F2">
            Crew
          </CathodeTabsTab>
          <CathodeTabsTab value="nav" fkey="F3">
            Nav
          </CathodeTabsTab>
        </CathodeTabsList>
        <CathodeTabsPanel value="status">
          ALL SYSTEMS NOMINAL. NEXT SCHEDULED BURN IN 04:12:55.
        </CathodeTabsPanel>
        <CathodeTabsPanel value="crew">7 CREW. 2 IN CRYO. 0 UNACCOUNTED.</CathodeTabsPanel>
        <CathodeTabsPanel value="nav">
          HEADING 042 MARK 7. ETA EARTH ORBIT: 10 MONTHS.
        </CathodeTabsPanel>
      </CathodeTabs>
    </div>
  );
}
