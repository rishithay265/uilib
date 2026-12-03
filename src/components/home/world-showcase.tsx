"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import * as React from "react";

import { CathodeAlert } from "../../../registry/items/components/cathode-alert/cathode-alert";
import { CathodeBadge } from "../../../registry/items/components/cathode-badge/cathode-badge";
import { CathodeButton } from "../../../registry/items/components/cathode-button/cathode-button";
import * as CathodeCard from "../../../registry/items/components/cathode-card/cathode-card";
import * as CathodeField from "../../../registry/items/components/cathode-field/cathode-field";
import { CathodeProgress } from "../../../registry/items/components/cathode-progress/cathode-progress";
import { CathodeSwitch } from "../../../registry/items/components/cathode-switch/cathode-switch";
import { GetawayAlert } from "../../../registry/items/components/getaway-alert/getaway-alert";
import { GetawayBadge } from "../../../registry/items/components/getaway-badge/getaway-badge";
import { GetawayButton } from "../../../registry/items/components/getaway-button/getaway-button";
import * as GetawayCard from "../../../registry/items/components/getaway-card/getaway-card";
import * as GetawayField from "../../../registry/items/components/getaway-field/getaway-field";
import { GetawayProgress } from "../../../registry/items/components/getaway-progress/getaway-progress";
import { GetawaySwitch } from "../../../registry/items/components/getaway-switch/getaway-switch";
import { GrimoireAlert } from "../../../registry/items/components/grimoire-alert/grimoire-alert";
import { GrimoireBadge } from "../../../registry/items/components/grimoire-badge/grimoire-badge";
import { GrimoireButton } from "../../../registry/items/components/grimoire-button/grimoire-button";
import * as GrimoireCard from "../../../registry/items/components/grimoire-card/grimoire-card";
import * as GrimoireField from "../../../registry/items/components/grimoire-field/grimoire-field";
import { GrimoireProgress } from "../../../registry/items/components/grimoire-progress/grimoire-progress";
import { GrimoireSwitch } from "../../../registry/items/components/grimoire-switch/grimoire-switch";
import { HalftoneAlert } from "../../../registry/items/components/halftone-alert/halftone-alert";
import { HalftoneBadge } from "../../../registry/items/components/halftone-badge/halftone-badge";
import { HalftoneButton } from "../../../registry/items/components/halftone-button/halftone-button";
import * as HalftoneCard from "../../../registry/items/components/halftone-card/halftone-card";
import * as HalftoneField from "../../../registry/items/components/halftone-field/halftone-field";
import { HalftoneProgress } from "../../../registry/items/components/halftone-progress/halftone-progress";
import { HalftoneSwitch } from "../../../registry/items/components/halftone-switch/halftone-switch";
import { cn } from "../../lib/utils";

/** The parts every theme exports under the same props. */
type Kit = {
  Button: React.ComponentType<{
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    children?: React.ReactNode;
  }>;
  Badge: React.ComponentType<{
    variant?: "default" | "secondary" | "outline";
    children?: React.ReactNode;
  }>;
  Card: React.ComponentType<{ className?: string; children?: React.ReactNode }>;
  CardHeader: React.ComponentType<{ children?: React.ReactNode }>;
  CardTitle: React.ComponentType<{ children?: React.ReactNode }>;
  CardDescription: React.ComponentType<{ children?: React.ReactNode }>;
  CardContent: React.ComponentType<{ className?: string; children?: React.ReactNode }>;
  CardFooter: React.ComponentType<{ children?: React.ReactNode }>;
  Field: React.ComponentType<{ children?: React.ReactNode }>;
  FieldLabel: React.ComponentType<{ children?: React.ReactNode }>;
  Input: React.ComponentType<{ placeholder?: string }>;
  Switch: React.ComponentType<{ defaultChecked?: boolean; id?: string }>;
  Progress: React.ComponentType<{ value: number; label?: React.ReactNode }>;
  Alert: React.ComponentType<{ title?: React.ReactNode; children?: React.ReactNode }>;
};

type Copy = {
  badge: string;
  title: string;
  description: string;
  field: string;
  placeholder: string;
  toggle: string;
  progress: string;
  primary: string;
  secondary: string;
  alertTitle: string;
  alert: string;
};

type World = {
  id: "halftone" | "getaway" | "cathode" | "grimoire";
  name: string;
  genre: string;
  stage: string;
  chips: string[];
  kit: Kit;
  copy: Copy;
};

const worlds: World[] = [
  {
    id: "halftone",
    name: "Halftone",
    genre: "Comic print",
    stage: "bg-halftone-bg font-halftone-body text-halftone-fg",
    chips: ["--halftone-accent", "--halftone-accent-2", "--halftone-yellow", "--halftone-line"],
    kit: {
      Button: HalftoneButton,
      Badge: HalftoneBadge,
      Card: HalftoneCard.HalftoneCard,
      CardHeader: HalftoneCard.HalftoneCardHeader,
      CardTitle: HalftoneCard.HalftoneCardTitle,
      CardDescription: HalftoneCard.HalftoneCardDescription,
      CardContent: HalftoneCard.HalftoneCardContent,
      CardFooter: HalftoneCard.HalftoneCardFooter,
      Field: HalftoneField.HalftoneField,
      FieldLabel: HalftoneField.HalftoneFieldLabel,
      Input: HalftoneField.HalftoneInput,
      Switch: HalftoneSwitch,
      Progress: HalftoneProgress,
      Alert: HalftoneAlert,
    },
    copy: {
      badge: "Issue 12",
      title: "Join the league",
      description: "Every hero needs a secret identity.",
      field: "Code name",
      placeholder: "The Night Courier",
      toggle: "Wear the cape",
      progress: "Training",
      primary: "Suit up",
      secondary: "Later",
      alertTitle: "Meanwhile…",
      alert: "A signal lights up the sky over the harbour.",
    },
  },
  {
    id: "getaway",
    name: "Getaway",
    genre: "Neon heist",
    stage:
      "bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_35%,transparent),transparent_60%),radial-gradient(90%_70%_at_0%_0%,color-mix(in_oklab,var(--getaway-accent-2)_22%,transparent),transparent_65%)] font-getaway-body text-getaway-fg",
    chips: ["--getaway-accent", "--getaway-accent-2", "--getaway-cash", "--getaway-gold"],
    kit: {
      Button: GetawayButton,
      Badge: GetawayBadge,
      Card: GetawayCard.GetawayCard,
      CardHeader: GetawayCard.GetawayCardHeader,
      CardTitle: GetawayCard.GetawayCardTitle,
      CardDescription: GetawayCard.GetawayCardDescription,
      CardContent: GetawayCard.GetawayCardContent,
      CardFooter: GetawayCard.GetawayCardFooter,
      Field: GetawayField.GetawayField,
      FieldLabel: GetawayField.GetawayFieldLabel,
      Input: GetawayField.GetawayInput,
      Switch: GetawaySwitch,
      Progress: GetawayProgress,
      Alert: GetawayAlert,
    },
    copy: {
      badge: "New job",
      title: "Join the crew",
      description: "One drive, one drop, no questions.",
      field: "Alias",
      placeholder: "Nightshift",
      toggle: "Radio in cars",
      progress: "Prep",
      primary: "Take job",
      secondary: "Pass",
      alertTitle: "Unknown number",
      alert: "Meet at the pier at midnight. Come alone.",
    },
  },
  {
    id: "cathode",
    name: "Cathode",
    genre: "Phosphor terminal",
    stage: "bg-cathode-bg font-cathode-body text-cathode-fg",
    chips: ["--cathode-fg", "--cathode-muted", "--cathode-line", "--cathode-danger"],
    kit: {
      Button: CathodeButton,
      Badge: CathodeBadge,
      Card: CathodeCard.CathodeCard,
      CardHeader: CathodeCard.CathodeCardHeader,
      CardTitle: CathodeCard.CathodeCardTitle,
      CardDescription: CathodeCard.CathodeCardDescription,
      CardContent: CathodeCard.CathodeCardContent,
      CardFooter: CathodeCard.CathodeCardFooter,
      Field: CathodeField.CathodeField,
      FieldLabel: CathodeField.CathodeFieldLabel,
      Input: CathodeField.CathodeInput,
      Switch: CathodeSwitch,
      Progress: CathodeProgress,
      Alert: CathodeAlert,
    },
    copy: {
      badge: "Deck C",
      title: "Crew signup",
      description: "Report to the bridge for assignment.",
      field: "Crew ID",
      placeholder: "hale-07",
      toggle: "Cryo cycle",
      progress: "Clearance",
      primary: "Enlist",
      secondary: "Abort",
      alertTitle: "Uplink",
      alert: "Transmission received. Decoding.",
    },
  },
  {
    id: "grimoire",
    name: "Grimoire",
    genre: "Illuminated fantasy",
    stage: "bg-grimoire-bg font-grimoire-body text-grimoire-fg",
    chips: ["--grimoire-gold", "--grimoire-accent", "--grimoire-rubric", "--grimoire-accent-2"],
    kit: {
      Button: GrimoireButton,
      Badge: GrimoireBadge,
      Card: GrimoireCard.GrimoireCard,
      CardHeader: GrimoireCard.GrimoireCardHeader,
      CardTitle: GrimoireCard.GrimoireCardTitle,
      CardDescription: GrimoireCard.GrimoireCardDescription,
      CardContent: GrimoireCard.GrimoireCardContent,
      CardFooter: GrimoireCard.GrimoireCardFooter,
      Field: GrimoireField.GrimoireField,
      FieldLabel: GrimoireField.GrimoireFieldLabel,
      Input: GrimoireField.GrimoireInput,
      Switch: GrimoireSwitch,
      Progress: GrimoireProgress,
      Alert: GrimoireAlert,
    },
    copy: {
      badge: "Chapter I",
      title: "Join the order",
      description: "Swear upon the lantern and be named.",
      field: "Name of the hero",
      placeholder: "Wren of the Fens",
      toggle: "Torchlight",
      progress: "Renown",
      primary: "Swear",
      secondary: "Depart",
      alertTitle: "A missive",
      alert: "The council awaits you at the drowned abbey.",
    },
  },
];

/** One composition, rendered unchanged with whichever kit it is given. */
function Composition({ kit: Ui, copy, id }: { kit: Kit; copy: Copy; id: string }) {
  const switchId = `${id}-toggle`;

  return (
    <div className="grid w-full max-w-3xl items-start gap-6 md:grid-cols-[1.15fr_1fr]">
      <Ui.Card className="w-full">
        <Ui.CardHeader>
          <Ui.Badge variant="secondary">{copy.badge}</Ui.Badge>
          <Ui.CardTitle>{copy.title}</Ui.CardTitle>
          <Ui.CardDescription>{copy.description}</Ui.CardDescription>
        </Ui.CardHeader>
        <Ui.CardContent className="flex flex-col gap-4">
          <Ui.Field>
            <Ui.FieldLabel>{copy.field}</Ui.FieldLabel>
            <Ui.Input placeholder={copy.placeholder} />
          </Ui.Field>
          <div className="flex items-center justify-between gap-4">
            <label htmlFor={switchId}>{copy.toggle}</label>
            <Ui.Switch id={switchId} defaultChecked />
          </div>
        </Ui.CardContent>
        <Ui.CardFooter>
          <Ui.Button>{copy.primary}</Ui.Button>
          <Ui.Button variant="secondary">{copy.secondary}</Ui.Button>
        </Ui.CardFooter>
      </Ui.Card>
      <div className="flex flex-col gap-6">
        <Ui.Progress value={64} label={copy.progress} />
        <Ui.Alert title={copy.alertTitle}>{copy.alert}</Ui.Alert>
      </div>
    </div>
  );
}

const sharedSource = `<Card>
  <CardHeader>
    <Badge variant="secondary">…</Badge>
    <CardTitle>…</CardTitle>
  </CardHeader>
  <CardContent>
    <Field>
      <FieldLabel>…</FieldLabel>
      <Input placeholder="…" />
    </Field>
    <Switch defaultChecked />
  </CardContent>
  <CardFooter>
    <Button>…</Button>
    <Button variant="secondary">…</Button>
  </CardFooter>
</Card>`;

/**
 * Four tabs, one per world. The same JSX tree renders with each theme's components, which is
 * the whole point: switching worlds is swapping an import.
 */
export function WorldShowcase() {
  const [active, setActive] = React.useState<World["id"]>("halftone");
  const world = worlds.find((entry) => entry.id === active) ?? worlds[0];

  return (
    <TabsPrimitive.Root
      value={active}
      onValueChange={(value: World["id"]) => setActive(value)}
      className="flex w-full flex-col gap-4"
    >
      <TabsPrimitive.List
        aria-label="Choose a world"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {worlds.map((entry) => (
          <TabsPrimitive.Tab
            key={entry.id}
            value={entry.id}
            className="group flex flex-col items-start gap-2 rounded-lg border bg-card px-3 py-2.5 text-left transition-colors outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring data-active:border-foreground data-active:bg-muted/60"
          >
            <span className="flex gap-1" aria-hidden="true">
              {entry.chips.map((chip) => (
                <span
                  key={chip}
                  className="size-3.5 rounded-full border border-foreground/15"
                  style={{ background: `var(${chip})` }}
                />
              ))}
            </span>
            <span className="text-sm font-semibold">{entry.name}</span>
            <span className="text-xs text-muted-foreground">{entry.genre}</span>
          </TabsPrimitive.Tab>
        ))}
      </TabsPrimitive.List>
      {worlds.map((entry) => (
        <TabsPrimitive.Panel
          key={entry.id}
          value={entry.id}
          className="overflow-hidden rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div
            className={cn(
              "flex min-h-[30rem] items-center justify-center p-6 sm:p-10",
              entry.stage,
            )}
          >
            <Composition kit={entry.kit} copy={entry.copy} id={entry.id} />
          </div>
        </TabsPrimitive.Panel>
      ))}
      <details className="rounded-lg border bg-muted/30 text-sm">
        <summary className="cursor-pointer px-3 py-2 font-medium">
          The JSX behind every tab, with only the {world.name} prefix changed
        </summary>
        <pre className="overflow-x-auto border-t px-3 py-3 font-mono text-xs leading-relaxed">
          {sharedSource.replaceAll(/<\/?(\w+)/gu, (match, name: string) =>
            match.replace(name, `${world.name}${name}`),
          )}
        </pre>
      </details>
    </TabsPrimitive.Root>
  );
}
