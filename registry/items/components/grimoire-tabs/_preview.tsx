"use client";

import {
  GrimoireTabs,
  GrimoireTabsList,
  GrimoireTabsPanel,
  GrimoireTabsTab,
} from "./grimoire-tabs";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <GrimoireTabs defaultValue="lore" className="w-full max-w-lg">
        <GrimoireTabsList>
          <GrimoireTabsTab value="lore">Lore</GrimoireTabsTab>
          <GrimoireTabsTab value="bestiary">Bestiary</GrimoireTabsTab>
          <GrimoireTabsTab value="atlas">Atlas</GrimoireTabsTab>
        </GrimoireTabsList>
        <GrimoireTabsPanel value="lore">
          <p className="grimoire-dropcap">
            Before the river had a name, the valley belonged to the herons, and the herons kept no
            records at all.
          </p>
        </GrimoireTabsPanel>
        <GrimoireTabsPanel value="bestiary">
          Marsh wights, reed lurkers and the slow grey elk that walk only in fog.
        </GrimoireTabsPanel>
        <GrimoireTabsPanel value="atlas">
          The Fens, the Salt Road, and the drowned abbey of Ashvale.
        </GrimoireTabsPanel>
      </GrimoireTabs>
    </div>
  );
}
