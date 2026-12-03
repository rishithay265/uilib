"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { cn } from "cn";
import * as React from "react";

type GrimoireQuestStatus = "active" | "complete" | "failed";

type GrimoireQuestObjective = {
  label: React.ReactNode;
  done?: boolean;
  /** Shown as "2 / 5" after the label. */
  progress?: [current: number, total: number];
};

type GrimoireQuest = {
  id: string;
  title: string;
  region?: string;
  status?: GrimoireQuestStatus;
  objectives: GrimoireQuestObjective[];
  reward?: React.ReactNode;
};

type GrimoireQuestLogProps = Omit<AccordionPrimitive.Root.Props, "children"> & {
  quests: GrimoireQuest[];
};

const statusText: Record<GrimoireQuestStatus, string> = {
  active: "In progress",
  complete: "Complete",
  failed: "Failed",
};

const statusSigil: Record<GrimoireQuestStatus, { glyph: string; className: string }> = {
  active: { glyph: "✦", className: "text-grimoire-gold" },
  complete: { glyph: "❖", className: "text-grimoire-success" },
  failed: { glyph: "✠", className: "text-grimoire-danger" },
};

/**
 * A journal of quests as an accordion: each entry folds open to its objectives, with
 * finished steps struck through and a gem marker filled in.
 */
function GrimoireQuestLog({ className, quests, ...props }: GrimoireQuestLogProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="grimoire-quest-log"
      className={cn(
        "flex flex-col divide-y divide-grimoire-line/60 border-y border-grimoire-gold font-grimoire-body text-grimoire-fg",
        className,
      )}
      {...props}
    >
      {quests.map((quest) => {
        const status = quest.status ?? "active";
        const sigil = statusSigil[status];
        return (
          <AccordionPrimitive.Item key={quest.id} value={quest.id} data-status={status}>
            <AccordionPrimitive.Header>
              <AccordionPrimitive.Trigger className="group/quest flex w-full items-center gap-3 px-2 py-3 text-left hover:bg-grimoire-surface-2/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-grimoire-focus">
                <span aria-hidden="true" className={cn("text-lg leading-none", sigil.className)}>
                  {sigil.glyph}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span
                    className={cn(
                      "font-grimoire-display text-base font-semibold tracking-[0.04em]",
                      status !== "active" && "text-grimoire-muted",
                    )}
                  >
                    {quest.title}
                  </span>
                  <span className="text-sm text-grimoire-muted italic">
                    {[quest.region, statusText[status]].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="size-3 shrink-0 fill-grimoire-gold transition-transform duration-200 group-data-panel-open/quest:rotate-90"
                >
                  <path d="M3 1 9 6 3 11Z" />
                </svg>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Panel
              data-grimoire-motion=""
              className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0"
            >
              <ul className="flex flex-col gap-1.5 pr-2 pb-4 pl-9">
                {quest.objectives.map((objective, index) => (
                  // oxlint-disable-next-line react/no-array-index-key -- Objectives are a fixed, ordered list; position is their identity.
                  <li key={index} className="flex items-baseline gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 shrink-0 translate-y-[-1px] rotate-45 border border-grimoire-gold",
                        objective.done && "bg-grimoire-gold",
                      )}
                    />
                    <span
                      className={cn(
                        "flex-1",
                        objective.done &&
                          "text-grimoire-muted line-through decoration-grimoire-gold",
                      )}
                    >
                      {objective.label}
                      {objective.done ? <span className="sr-only"> (done)</span> : null}
                    </span>
                    {objective.progress ? (
                      <span className="text-sm text-grimoire-muted tabular-nums">
                        {objective.progress[0]} / {objective.progress[1]}
                      </span>
                    ) : null}
                  </li>
                ))}
                {quest.reward ? (
                  <li className="mt-1 text-sm">
                    <span className="font-grimoire-display text-xs font-bold tracking-[0.14em] text-grimoire-muted uppercase">
                      Reward{" "}
                    </span>
                    {quest.reward}
                  </li>
                ) : null}
              </ul>
            </AccordionPrimitive.Panel>
          </AccordionPrimitive.Item>
        );
      })}
    </AccordionPrimitive.Root>
  );
}

export {
  GrimoireQuestLog,
  type GrimoireQuest,
  type GrimoireQuestLogProps,
  type GrimoireQuestObjective,
  type GrimoireQuestStatus,
};
