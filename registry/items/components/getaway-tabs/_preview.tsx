"use client";

import { GetawayTabs, GetawayTabsList, GetawayTabsPanel, GetawayTabsTab } from "./getaway-tabs";

export function Preview() {
  return (
    <div className="w-full rounded-md bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] p-8 px-[max(2rem,calc((100%-36rem)/2))] font-getaway-body text-getaway-fg">
      <GetawayTabs defaultValue="brief">
        <GetawayTabsList>
          <GetawayTabsTab value="map">Map</GetawayTabsTab>
          <GetawayTabsTab value="brief">Brief</GetawayTabsTab>
          <GetawayTabsTab value="stats">Stats</GetawayTabsTab>
          <GetawayTabsTab value="settings">Settings</GetawayTabsTab>
        </GetawayTabsList>
        <GetawayTabsPanel value="map">Waypoint set: Pier 39, east docks.</GetawayTabsPanel>
        <GetawayTabsPanel value="brief">
          Lou wants the shipment moved before sunrise. Keep the heat down and don't scratch the
          paint.
        </GetawayTabsPanel>
        <GetawayTabsPanel value="stats">Driving 78 · Stealth 41 · Stamina 66</GetawayTabsPanel>
        <GetawayTabsPanel value="settings">Audio, display and controls.</GetawayTabsPanel>
      </GetawayTabs>
    </div>
  );
}
