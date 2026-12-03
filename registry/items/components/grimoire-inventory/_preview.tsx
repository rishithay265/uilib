"use client";

import { type GrimoireItem, GrimoireInventory } from "./grimoire-inventory";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const items: GrimoireItem[] = [
  {
    id: "lantern",
    name: "Lantern of Ashvale",
    rarity: "epic",
    kind: "Relic",
    icon: icon("M9 3h6M10 3v3M14 3v3M7 6h10l-1 13H8zM12 10v5M10 21h4"),
    description: "Burns without oil and casts no shadow behind its bearer.",
    stats: [
      ["Light radius", "12 yd"],
      ["Spirit ward", "+3"],
    ],
  },
  {
    id: "tonic",
    name: "Marshwort Tonic",
    rarity: "common",
    kind: "Tonic",
    quantity: 5,
    icon: icon("M10 3h4M11 3v5l-4 6a4 4 0 0 0 3.4 6h3.2A4 4 0 0 0 17 14l-4-6V3M8 15h8"),
    description: "Bitter, green, and better than nothing.",
    stats: [["Restores", "25 vitality"]],
  },
  {
    id: "blade",
    name: "Heron-Feather Blade",
    rarity: "rare",
    kind: "Sword",
    icon: icon("M19 3 9 13M19 3l-1 5-8 8M19 3l-5 1-8 8M6 15l3 3M5 19l2-2"),
    stats: [
      ["Damage", "14–19"],
      ["Speed", "Swift"],
    ],
  },
  {
    id: "ring",
    name: "Ring of the Drowned Choir",
    rarity: "legendary",
    kind: "Ring",
    icon: icon("M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 4l3 4 3-4-3-1z"),
    description: "Those who wear it hear singing beneath still water.",
    stats: [["Aether", "+20"]],
  },
  {
    id: "key",
    name: "Bell-Tower Key",
    rarity: "uncommon",
    kind: "Key",
    icon: icon("M8 8a4 4 0 1 1 0 .01M11 11l9 9M16 16l2-2M18 18l2-2"),
    description: "Iron, cold, and heavier than it looks.",
  },
  {
    id: "scroll",
    name: "Scroll of Mending",
    rarity: "uncommon",
    kind: "Scroll",
    quantity: 2,
    icon: icon("M7 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3h11M7 4a3 3 0 0 0-3 3v1h3M10 9h5M10 13h5"),
  },
];

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <div className="w-full max-w-sm grimoire-parchment p-5 grimoire-frame">
        <p className="mb-3 text-center font-grimoire-display text-sm font-bold tracking-[0.18em] uppercase">
          Satchel
        </p>
        <GrimoireInventory items={items} slots={12} label="Satchel" />
      </div>
    </div>
  );
}
