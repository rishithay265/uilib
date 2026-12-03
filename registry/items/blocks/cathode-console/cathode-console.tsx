"use client";

import { cn } from "cn";
import * as React from "react";

import { CathodeAlert } from "../../components/cathode-alert/cathode-alert";
import { CathodeBadge } from "../../components/cathode-badge/cathode-badge";
import { CathodeButton } from "../../components/cathode-button/cathode-button";
import { CathodeProgress } from "../../components/cathode-progress/cathode-progress";
import { CathodeLamp, CathodeReadout } from "../../components/cathode-readout/cathode-readout";
import {
  CathodeTabs,
  CathodeTabsList,
  CathodeTabsPanel,
  CathodeTabsTab,
} from "../../components/cathode-tabs/cathode-tabs";
import {
  type CathodeTerminalLine,
  CathodeTerminal,
} from "../../components/cathode-terminal/cathode-terminal";

type CathodeConsoleProps = Omit<React.ComponentProps<"section">, "children"> & {
  /** Vessel or system name shown in the header bar. */
  vessel?: string;
};

const bootLines: CathodeTerminalLine[] = [
  { kind: "system", text: "MERIDIAN OS 4.2 READY" },
  { kind: "input", text: "diag --all" },
  { text: "REACTOR  OK     LIFE SUPPORT  OK" },
  { text: "NAV      OK     COMMS         DEGRADED" },
  { kind: "error", text: "AIRLOCK 2 SEAL DEGRADED" },
];

const crew = [
  { name: "OKAFOR, N.", station: "Bridge", state: "ok" },
  { name: "VANCE, T.", station: "Med bay", state: "warn" },
  { name: "ABARA, D.", station: "Engineering", state: "ok" },
  { name: "HALE, R.", station: "Cryo", state: "off" },
] as const;

const responses: Record<string, string> = {
  help: "COMMANDS: STATUS, SEAL, CLEAR",
  status: "ALL STATIONS REPORTING. 1 FAULT.",
  seal: "AIRLOCK 2 RESEALED. PRESSURE HOLDING.",
};

/**
 * A ship operations console: header bar, instrument readouts, a live terminal that answers a
 * few commands, a crew roster with status lamps, function-key tabs and an event log.
 */
function CathodeConsole({
  className,
  vessel = "Cargo tug Meridian",
  ...props
}: CathodeConsoleProps) {
  const [lines, setLines] = React.useState(bootLines);
  const [sealed, setSealed] = React.useState(false);

  const run = (command: string) => {
    const key = command.toLowerCase().split(" ")[0] ?? "";
    if (key === "clear") {
      setLines([]);
      return;
    }
    if (key === "seal") {
      setSealed(true);
    }
    setLines((current) => [
      ...current,
      { kind: "input", text: command },
      responses[key]
        ? { text: responses[key] }
        : { kind: "error", text: `${key.toUpperCase()}: COMMAND NOT RECOGNISED` },
    ]);
  };

  return (
    <section
      aria-label={`${vessel} console`}
      data-slot="cathode-console"
      className={cn(
        "flex flex-col gap-4 border-2 border-double border-cathode-line bg-cathode-bg p-4 font-cathode-body text-cathode-fg",
        className,
      )}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 cathode-inverse px-3 py-1 cathode-label text-lg">
        <h2>{vessel}</h2>
        <p className="flex items-center gap-4 text-base">
          <span>SHIFT 3</span>
          <span aria-label="Mission time">T+ 211:04:37</span>
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CathodeReadout label="Core temp" value="612" unit="K" detail="Nominal 580–640" />
        <CathodeReadout label="Fuel" value="18" unit="%" state="warn" detail="Reserve in 2h 10m" />
        <CathodeReadout
          label="Airlock 2"
          value={sealed ? "101" : "86"}
          unit="kPa"
          state={sealed ? "ok" : "alarm"}
          detail={sealed ? "Seal holding" : "Seal degraded"}
        />
        <CathodeReadout label="Crew" value="3" unit="/ 4" detail="1 in cryo" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <CathodeTerminal
          title="TTY-0 · try HELP"
          lines={lines}
          onCommand={run}
          className="min-h-72"
        />
        <div className="cathode-screen flex flex-col gap-3 border border-cathode-line p-3">
          <h3 className="relative z-[2] cathode-label text-lg text-cathode-muted">Crew roster</h3>
          <ul className="relative z-[2] flex flex-col gap-2 text-sm">
            {crew.map((member) => (
              <li key={member.name} className="flex items-center gap-2">
                <CathodeLamp
                  state={member.state}
                  label={member.state === "off" ? "asleep" : member.state}
                />
                <span className="flex-1">{member.name}</span>
                <CathodeBadge variant="outline">{member.station}</CathodeBadge>
              </li>
            ))}
          </ul>
          <div className="relative z-[2] mt-auto flex gap-2">
            <CathodeButton size="sm" onClick={() => run("status")}>
              Status
            </CathodeButton>
            <CathodeButton
              size="sm"
              variant="secondary"
              disabled={sealed}
              onClick={() => run("seal")}
            >
              Seal
            </CathodeButton>
          </div>
        </div>
      </div>

      <CathodeTabs defaultValue="power">
        <CathodeTabsList>
          <CathodeTabsTab value="power" fkey="F1">
            Power
          </CathodeTabsTab>
          <CathodeTabsTab value="log" fkey="F2">
            Log
          </CathodeTabsTab>
        </CathodeTabsList>
        <CathodeTabsPanel value="power" className="grid gap-4 sm:grid-cols-3">
          <CathodeProgress label="Reactor output" value={64} cells={16} />
          <CathodeProgress label="Battery" value={92} cells={16} />
          <CathodeProgress
            label="Shielding"
            value={sealed ? 70 : 31}
            cells={16}
            tone={sealed ? "default" : "danger"}
          />
        </CathodeTabsPanel>
        <CathodeTabsPanel value="log" className="flex flex-col gap-2">
          <CathodeAlert stamp="03:14:07" title="Course corrected">
            Burn complete. Delta-v nominal.
          </CathodeAlert>
          <CathodeAlert variant={sealed ? "success" : "danger"} stamp="03:15:22" title="Airlock 2">
            {sealed ? "Resealed from console." : "Seal degraded. Pressure falling."}
          </CathodeAlert>
        </CathodeTabsPanel>
      </CathodeTabs>
    </section>
  );
}

export { CathodeConsole, type CathodeConsoleProps };
