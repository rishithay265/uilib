"use client";

import * as React from "react";

import { GetawayButton } from "../../components/getaway-button/getaway-button";
import { GetawayMissionBanner } from "../../components/getaway-mission-banner/getaway-mission-banner";
import { GetawayKey, GetawayMark } from "../../components/getaway-prompt/getaway-prompt";
import { GetawayHud } from "./getaway-hud";

export function Preview() {
  const [cash, setCash] = React.useState(48_250);
  const [heat, setHeat] = React.useState(2);
  const [done, setDone] = React.useState(false);

  return (
    <div className="flex w-full flex-col gap-4 bg-getaway-bg p-4 sm:p-6">
      <GetawayHud
        cash={cash}
        heat={heat}
        heading={35}
        blips={[
          { x: 76, y: 22, kind: "objective", label: "Drop-off" },
          { x: 64, y: 70, kind: "hostile", label: "Patrol" },
        ]}
        prompt={
          <>
            Hold <GetawayKey>E</GetawayKey> to load the cargo.
          </>
        }
        objective={
          <>
            Take the van to the <GetawayMark tone="gold">harbor warehouse</GetawayMark>. Lose the{" "}
            <GetawayMark tone="accent">patrol</GetawayMark> first.
          </>
        }
        banner={
          done ? (
            <GetawayMissionBanner kicker="The Harbor Job" title="Job complete" reward="+$12,500" />
          ) : null
        }
      />
      <div className="flex flex-wrap justify-center gap-3">
        <GetawayButton
          size="sm"
          variant="secondary"
          onClick={() => setHeat((level) => Math.min(5, level + 1))}
        >
          Raise heat
        </GetawayButton>
        <GetawayButton size="sm" variant="secondary" onClick={() => setHeat(0)}>
          Lose them
        </GetawayButton>
        <GetawayButton
          size="sm"
          onClick={() => {
            setDone(true);
            setCash((value) => value + 12_500);
          }}
        >
          Finish job
        </GetawayButton>
      </div>
    </div>
  );
}
