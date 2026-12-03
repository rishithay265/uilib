"use client";

import { cn } from "cn";
import * as React from "react";

import { GrimoireBadge } from "../../components/grimoire-badge/grimoire-badge";
import { GrimoireButton } from "../../components/grimoire-button/grimoire-button";
import {
  GrimoireDialog,
  GrimoireDialogClose,
  GrimoireDialogContent,
  GrimoireDialogDescription,
  GrimoireDialogFooter,
  GrimoireDialogTitle,
  GrimoireDialogTrigger,
} from "../../components/grimoire-dialog/grimoire-dialog";
import {
  type GrimoireItem,
  GrimoireInventory,
} from "../../components/grimoire-inventory/grimoire-inventory";
import {
  GrimoireCorners,
  GrimoireDivider,
} from "../../components/grimoire-ornament/grimoire-ornament";
import { GrimoireProgress } from "../../components/grimoire-progress/grimoire-progress";
import {
  type GrimoireQuest,
  GrimoireQuestLog,
} from "../../components/grimoire-quest-log/grimoire-quest-log";
import {
  GrimoireTabs,
  GrimoireTabsList,
  GrimoireTabsPanel,
  GrimoireTabsTab,
} from "../../components/grimoire-tabs/grimoire-tabs";

type GrimoireAttribute = { name: string; value: number };

type GrimoireCharacterSheetProps = Omit<React.ComponentProps<"section">, "children"> & {
  name: string;
  /** Calling and origin, e.g. "Lantern-warden of the Fens". */
  epithet?: string;
  level: number;
  vitals: { health: number; mana: number; stamina: number };
  attributes: GrimoireAttribute[];
  items: GrimoireItem[];
  quests: GrimoireQuest[];
  /** Free-form biography for the Lore tab. */
  lore?: React.ReactNode;
  /** Called when the player confirms a level-up. */
  onLevelUp?: () => void;
};

function Crest({ name }: { name: string }) {
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <div
      aria-hidden="true"
      className="relative grid size-28 shrink-0 place-items-center bg-[radial-gradient(circle_at_50%_35%,var(--grimoire-surface),var(--grimoire-surface-2))] grimoire-frame"
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-2 size-[calc(100%-1rem)] fill-none stroke-grimoire-gold/60"
      >
        <path d="M50 4 92 26v30c0 20-18 34-42 40C26 90 8 76 8 56V26Z" strokeWidth="2" />
      </svg>
      <span className="relative font-grimoire-display text-5xl font-bold text-grimoire-rubric grimoire-engrave">
        {initial}
      </span>
    </div>
  );
}

/**
 * A character sheet bound in vellum: crest, name and level, vitals, attribute lozenges, and a
 * tabbed satchel, journal and lore, with a level-up missive.
 */
function GrimoireCharacterSheet({
  className,
  name,
  epithet,
  level,
  vitals,
  attributes,
  items,
  quests,
  lore,
  onLevelUp,
  ...props
}: GrimoireCharacterSheetProps) {
  return (
    <section
      aria-label={`${name}, character sheet`}
      data-slot="grimoire-character-sheet"
      className={cn(
        "relative flex flex-col gap-6 grimoire-parchment px-6 py-8 font-grimoire-body text-grimoire-fg grimoire-frame sm:px-10",
        className,
      )}
      {...props}
    >
      <GrimoireCorners />
      <header className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <Crest name={name} />
        <div className="flex flex-1 flex-col items-center gap-1.5 sm:items-start">
          <GrimoireBadge variant="legendary">Level {level}</GrimoireBadge>
          <h2 className="font-grimoire-display text-3xl leading-tight font-semibold tracking-[0.06em] grimoire-engrave">
            {name}
          </h2>
          {epithet ? <p className="text-lg text-grimoire-muted italic">{epithet}</p> : null}
        </div>
        <GrimoireDialog>
          <GrimoireDialogTrigger render={<GrimoireButton variant="secondary" />}>
            Level up
          </GrimoireDialogTrigger>
          <GrimoireDialogContent>
            <GrimoireDialogTitle>Rise to level {level + 1}</GrimoireDialogTitle>
            <GrimoireDialogDescription>
              Your deeds are recorded. Two attribute marks and one new talent await at the next
              shrine.
            </GrimoireDialogDescription>
            <GrimoireDialogFooter>
              <GrimoireDialogClose render={<GrimoireButton />} onClick={onLevelUp}>
                Ascend
              </GrimoireDialogClose>
              <GrimoireDialogClose render={<GrimoireButton variant="ghost" />}>
                Not yet
              </GrimoireDialogClose>
            </GrimoireDialogFooter>
          </GrimoireDialogContent>
        </GrimoireDialog>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <GrimoireProgress label="Vitality" tone="health" value={vitals.health} />
            <GrimoireProgress label="Aether" tone="mana" value={vitals.mana} />
            <GrimoireProgress label="Stamina" tone="stamina" value={vitals.stamina} />
          </div>
          <GrimoireDivider label="Attributes" />
          <dl className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3">
            {attributes.map((attribute) => (
              <div
                key={attribute.name}
                className="flex items-center justify-between gap-3 border border-grimoire-line bg-grimoire-surface/60 px-3 py-2"
              >
                <dt className="font-grimoire-display text-xs font-bold tracking-[0.1em] whitespace-nowrap uppercase">
                  {attribute.name}
                </dt>
                <dd className="relative grid size-9 place-items-center font-grimoire-display text-lg font-bold">
                  <span
                    aria-hidden="true"
                    className="absolute inset-1 rotate-45 border border-grimoire-gold"
                  />
                  <span className="relative">{attribute.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <GrimoireTabs defaultValue="satchel">
          <GrimoireTabsList>
            <GrimoireTabsTab value="satchel">Satchel</GrimoireTabsTab>
            <GrimoireTabsTab value="journal">Journal</GrimoireTabsTab>
            <GrimoireTabsTab value="lore">Lore</GrimoireTabsTab>
          </GrimoireTabsList>
          <GrimoireTabsPanel value="satchel">
            <GrimoireInventory items={items} slots={Math.max(15, items.length)} label="Satchel" />
          </GrimoireTabsPanel>
          <GrimoireTabsPanel value="journal">
            <GrimoireQuestLog quests={quests} defaultValue={quests[0] ? [quests[0].id] : []} />
          </GrimoireTabsPanel>
          <GrimoireTabsPanel value="lore">{lore}</GrimoireTabsPanel>
        </GrimoireTabs>
      </div>
    </section>
  );
}

export { GrimoireCharacterSheet, type GrimoireAttribute, type GrimoireCharacterSheetProps };
