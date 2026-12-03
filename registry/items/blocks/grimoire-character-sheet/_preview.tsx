"use client";

import * as React from "react";

import type { GrimoireItem } from "../../components/grimoire-inventory/grimoire-inventory";
import { GrimoireCharacterSheet } from "./grimoire-character-sheet";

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
  const [level, setLevel] = React.useState(7);

  return (
    <div className="w-full bg-grimoire-bg p-4 sm:p-8">
      <GrimoireCharacterSheet
        name="Wren Ashdown"
        epithet="Lantern-warden of the Fens"
        level={level}
        onLevelUp={() => setLevel((value) => value + 1)}
        vitals={{ health: 72, mana: 45, stamina: 88 }}
        attributes={[
          { name: "Might", value: 12 },
          { name: "Wit", value: 16 },
          { name: "Grace", value: 14 },
          { name: "Resolve", value: 11 },
        ]}
        items={items}
        quests={[
          {
            id: "beacons",
            title: "The Three Beacons",
            region: "Ashvale Fens",
            objectives: [
              { label: "Speak with the ferryman", done: true },
              { label: "Gather moonpetals", progress: [2, 5] },
              { label: "Light the beacons before the new moon" },
            ],
            reward: "120 renown",
          },
          {
            id: "bell",
            title: "A Bell Without a Voice",
            region: "Drowned Abbey",
            objectives: [{ label: "Recover the bell clapper" }],
          },
        ]}
        lore={
          <p className="grimoire-dropcap">
            Raised by the lamplighters of Ashvale, Wren learned the marsh paths before she learned
            her letters. She carries the abbey's last lantern and does not speak of what she saw
            beneath the water.
          </p>
        }
      />
    </div>
  );
}
