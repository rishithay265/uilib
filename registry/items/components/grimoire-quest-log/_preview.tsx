"use client";

import { GrimoireQuestLog } from "./grimoire-quest-log";

export function Preview() {
  return (
    <div className="flex w-full flex-col items-center gap-8 bg-grimoire-bg p-8 font-grimoire-body text-grimoire-fg">
      <GrimoireQuestLog
        className="w-full max-w-md"
        defaultValue={["beacons"]}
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
            reward: "120 renown, Lantern of Ashvale",
          },
          {
            id: "bell",
            title: "A Bell Without a Voice",
            region: "Drowned Abbey",
            objectives: [{ label: "Recover the bell clapper" }],
          },
          {
            id: "toll",
            title: "Toll of the Salt Road",
            region: "Salt Road",
            status: "complete",
            objectives: [{ label: "Pay the bridge-warden", done: true }],
          },
        ]}
      />
    </div>
  );
}
