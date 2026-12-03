"use client";

import * as React from "react";

import { type CathodeTerminalLine, CathodeTerminal } from "./cathode-terminal";

const boot: CathodeTerminalLine[] = [
  { kind: "system", text: "MERIDIAN OS 4.2  (c) Halden Freight Systems" },
  { kind: "system", text: "MEMORY CHECK ......... 640K OK" },
  { kind: "input", text: "status --deck C" },
  { text: "DECK C   PRESSURE 101.3 kPa   O2 21.4%   CREW 3" },
  { kind: "error", text: "AIRLOCK 2 SEAL DEGRADED" },
];

export function Preview() {
  const [lines, setLines] = React.useState(boot);

  return (
    <div className="flex w-full flex-col items-center gap-6 bg-cathode-bg p-8 font-cathode-body text-cathode-fg">
      <CathodeTerminal
        className="w-full max-w-xl"
        lines={lines}
        onCommand={(command) =>
          setLines((current) => [
            ...current,
            { kind: "input", text: command },
            { text: `${command.split(" ")[0]?.toUpperCase()}: COMMAND NOT RECOGNISED` },
          ])
        }
      />
    </div>
  );
}
