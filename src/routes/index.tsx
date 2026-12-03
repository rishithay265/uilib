import { IconArrowRight, IconBrandGithub } from "@tabler/icons-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

import {
  CathodeLamp,
  CathodeReadout,
} from "../../registry/items/components/cathode-readout/cathode-readout";
import { GetawayCashCounter } from "../../registry/items/components/getaway-cash-counter/getaway-cash-counter";
import { GetawayHeatMeter } from "../../registry/items/components/getaway-heat-meter/getaway-heat-meter";
import { GrimoireBadge } from "../../registry/items/components/grimoire-badge/grimoire-badge";
import { GrimoireDivider } from "../../registry/items/components/grimoire-ornament/grimoire-ornament";
import { HalftoneBalloon } from "../../registry/items/components/halftone-balloon/halftone-balloon";
import { HalftoneBurst } from "../../registry/items/components/halftone-burst/halftone-burst";
import { WorldShowcase } from "../components/home/world-showcase";
import { getSeoHead } from "../lib/seo";
import { siteConfig } from "../lib/site-config";

export const Route = createFileRoute("/")({
  head: () =>
    getSeoHead({
      title: siteConfig.name,
      description: siteConfig.description,
      path: "/",
    }),
  component: HomePage,
});

const tiles = [
  {
    slug: "halftone",
    name: "Halftone",
    line: "Ink lines, dot screens and misregistered plates. For loud launches and playful products.",
    stage: "bg-halftone-bg text-halftone-fg",
    art: (
      <div className="flex items-center gap-2">
        <HalftoneBurst className="w-36 [&>span:last-child]:text-2xl" tilt={-6}>
          Pow!
        </HalftoneBurst>
        <HalftoneBalloon tail="bottom-left" className="max-w-[9rem] px-5 py-3 text-[0.65rem]">
          Ship it!
        </HalftoneBalloon>
      </div>
    ),
  },
  {
    slug: "getaway",
    name: "Getaway",
    line: "Glass HUDs, poster type and siren light. For dashboards that should feel like a heist.",
    stage:
      "bg-getaway-bg bg-[radial-gradient(120%_90%_at_80%_110%,color-mix(in_oklab,var(--getaway-accent)_40%,transparent),transparent_60%)] text-getaway-fg",
    art: (
      <div className="flex flex-col items-end gap-2">
        <GetawayCashCounter value={1_250_000} duration={0} showDelta={false} />
        <GetawayHeatMeter level={3} className="getaway-glass px-2 py-1" />
      </div>
    ),
  },
  {
    slug: "cathode",
    name: "Cathode",
    line: "One phosphor ink, scanlines and brackets. For consoles, ops tools and developer products.",
    stage: "bg-cathode-bg text-cathode-fg",
    art: (
      <div className="flex flex-col items-start gap-2">
        <CathodeReadout label="Core temp" value="612" unit="K" className="min-w-44" />
        <span className="flex items-center gap-2 cathode-label text-sm text-cathode-muted">
          <CathodeLamp state="warn" /> Uplink degraded
        </span>
      </div>
    ),
  },
  {
    slug: "grimoire",
    name: "Grimoire",
    line: "Vellum, gilt rules and Roman capitals. For games, communities and anything with lore.",
    stage: "bg-grimoire-bg text-grimoire-fg grimoire-parchment",
    art: (
      <div className="flex w-full max-w-60 flex-col items-center gap-3">
        <p className="font-grimoire-display text-lg font-semibold tracking-[0.08em] grimoire-engrave">
          The Lantern of Ashvale
        </p>
        <GrimoireDivider className="w-full" />
        <div className="flex gap-2">
          <GrimoireBadge variant="epic">Epic</GrimoireBadge>
          <GrimoireBadge variant="outline">Relic</GrimoireBadge>
        </div>
      </div>
    ),
  },
] as const;

function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-16 sm:px-6 sm:py-24">
      <section className="flex flex-col items-start gap-6">
        <p className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
          A shadcn registry · 4 themes · light and dark
        </p>
        <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          Four worlds. <span className="text-muted-foreground">One component API.</span>
        </h1>
        <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
          Lore is a set of complete design systems for shadcn: comic print, neon heist, phosphor
          terminal and illuminated fantasy. Each has its own tokens, type, shapes and motion, and
          every one shares the same props, so changing world means changing an import.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/docs/$slug" params={{ slug: "installation" }} />}
          >
            Get started
            <IconArrowRight data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            render={<Link to="/$section" params={{ section: "components" }} />}
          >
            Browse components
          </Button>
          <Button
            variant="ghost"
            size="lg"
            nativeButton={false}
            // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- Label is provided by the parent's children.
            render={<a href={siteConfig.repositoryUrl} target="_blank" rel="noopener noreferrer" />}
          >
            <IconBrandGithub data-icon="inline-start" />
            GitHub
          </Button>
        </div>
      </section>

      <section aria-labelledby="same-api" className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 id="same-api" className="text-2xl font-semibold tracking-tight">
            Same markup, four worlds
          </h2>
          <p className="text-muted-foreground">
            Pick a world. The card, field, switch, meter and alert below are the same JSX each time;
            only the components change.
          </p>
        </div>
        <WorldShowcase />
      </section>

      <section aria-labelledby="worlds" className="flex flex-col gap-5">
        <h2 id="worlds" className="text-2xl font-semibold tracking-tight">
          Each world goes further
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {tiles.map((tile) => (
            <li key={tile.slug}>
              <Link
                to="/docs/$slug"
                params={{ slug: tile.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border transition-colors outline-none hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div
                  className={`flex h-52 items-center justify-center p-6 ${tile.stage}`}
                  aria-hidden="true"
                >
                  {tile.art}
                </div>
                <div className="flex flex-1 flex-col gap-1 border-t bg-card p-4">
                  <p className="flex items-center gap-2 font-semibold">
                    {tile.name}
                    <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </p>
                  <p className="text-sm text-muted-foreground">{tile.line}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="install"
        className="grid gap-6 rounded-xl border bg-muted/30 p-6 sm:grid-cols-[1fr_1.2fr] sm:items-center sm:p-8"
      >
        <div className="flex flex-col gap-2">
          <h2 id="install" className="text-2xl font-semibold tracking-tight">
            Install a whole world
          </h2>
          <p className="text-muted-foreground">
            Each kit brings the theme, its open-licence fonts, every component and every block. Or
            add pieces one at a time.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-lg border bg-background p-4 font-mono text-sm">
          <code>npx shadcn@latest add {siteConfig.namespace}/grimoire-kit</code>
        </pre>
      </section>
    </div>
  );
}
