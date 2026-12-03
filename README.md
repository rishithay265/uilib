# Lore

A shadcn registry of four complete design systems, each inspired by a kind of world people love
to play in and read about. Every world ships the same component API, so switching worlds means
switching an import prefix, not rewriting a screen.

| World        | Inspired by                                   | Signature pieces                              |
| ------------ | --------------------------------------------- | --------------------------------------------- |
| **Halftone** | Golden-age comic books: ink, Ben-Day dots     | Word balloon, impact burst, panel grid        |
| **Getaway**  | Open-world crime games: neon dusk, HUD chrome | Heat meter, cash counter, minimap, mission banner |
| **Cathode**  | Retro-future terminals: phosphor and printout | Terminal, lamp readouts                       |
| **Grimoire** | Fantasy RPGs: vellum, gilt, rarity tiers      | Inventory, quest log, ornaments               |

Each world has light and dark modes, open-licence fonts, tokens namespaced to the world
(`--grimoire-gold`, `bg-cathode-surface`), shared core components (Button, Badge, Card, Field,
Switch, Checkbox, Progress, Tabs, Dialog, Alert), signature pieces, a full-page block and a kit
item that installs everything at once. Everything is original: no franchise names, logos,
characters, artwork or proprietary fonts.

```bash
npx shadcn@latest add @lore/grimoire-kit
```

Add the `@lore` registry to `components.json` first; see `registry/docs/installation.mdx`.

## Develop

```bash
vp install
vp dev                       # docs site with live previews
vp check                     # format, lint, typecheck
vp test run                  # unit tests, including WCAG contrast gates for every theme
bun --bun ./scripts/doctor.ts
vp build
```

Theme tokens live in `registry/items/themes/<world>-theme/_registry.mdx`; components, signature
pieces, blocks and kits live under `registry/items/**`. The design language for each world is
documented in `registry/docs/<world>.mdx`.

Built on the [\_cn](https://github.com/jakejarvis/_cn) registry template (TanStack Start + Vite+).
The template's authoring reference follows.

## Usage

### Configuration

Edit `registry/config.ts`.

```ts
export const registryConfig = {
  name: "_cn",
  registryName: "_cn",
  namespace: "@underscore-cn",
  description: "Installable components for your project.",
  homepage: "https://underscore-cn.vercel.app",
  repositoryUrl: "https://github.com/jakejarvis/_cn",
} as const;
```

Set `homepage` before deploying. Install commands and local registry dependency URLs are built from this value.

### Author Docs

Create public documentation pages under `registry/docs/`.

```text
registry/docs/
  index.mdx
  installation.mdx
  registry.mdx
```

Docs render under `/docs`: `registry/docs/index.mdx` becomes `/docs`, and `registry/docs/installation.mdx` becomes `/docs/installation`. Keep docs files directly under `registry/docs` for now; nested docs pages are not supported yet.

```mdx
---
title: Installation
description: Install and run this registry.
order: 1
group: Getting Started
---

# Installation

Use Markdown or MDX with the built-in docs components.
```

### Add A Registry Item

#### Automatic

Run `bun --bun ./scripts/new.ts` to interactively scaffold new registry items under `registry/items/**`.

It's always a good idea to also run `bun --bun ./scripts/doctor.ts` after making changes in the `registry` directory; this validates registry metadata and reports ignored or suspicious files within the directory.

#### Manual

Create a folder under `registry/items/<section>/<item-name>/`.

```text
registry/items/components/example-card/
  _registry.mdx
  _preview.tsx
  example-card.tsx
```

Write metadata and usage docs in `_registry.mdx`.

````mdx
---
name: example-card
type: registry:ui
title: Example Card
description: A compact card component.
registryDependencies:
  - card
localRegistryDependencies:
  - other-local-item
---

Use the component anywhere you need a compact content summary.

```tsx
import { ExampleCard } from "@/components/ui/example-card";

export function Example() {
  return <ExampleCard />;
}
```
````

Put the interactive preview in `_preview.tsx`.

```tsx
"use client";

import { ExampleCard } from "./example-card";

export function Preview() {
  return <ExampleCard />;
}
```

For a one-file component, the catalog infers the source file from the item root and `name`, then emits a shadcn target placeholder such as `@ui/example-card.tsx`. List `files` explicitly in frontmatter for hooks, libs, blocks, pages, custom target paths, or any item with multiple published files; file paths are relative to the item `_registry.mdx` file. Metadata-only styles, themes, fonts, bases, and universal items can omit `files`. Do not publish `_registry.mdx`, `_preview.tsx`, or other authoring-only files.

The MDX body renders as the optional Usage section on the docs page. Fenced code blocks are syntax highlighted and keep the docs site's copy button. `_preview.tsx` is authoring-only and can use local state or events behind its `"use client"` boundary, but server-only logic should stay out of previews. Use `localRegistryDependencies` for dependencies on other local registry items; they are converted into canonical registry URLs in the public JSON.

## Server

The public registry index is available at both the root and `/r` paths, while installable item JSON lives under `/r`:

- `/registry.json` serves the registry index.
- `/r/registry.json` serves the same registry index.
- `/r/<name>.json` serves an item JSON file.
- Both index routes support shadcn's [dynamic search](https://ui.shadcn.com/docs/registry/dynamic-search): `q`, `type` (comma-separated item types), `limit` (max 100), and `offset` filter and rank items server-side and add a `pagination` object to the response. Requests without these parameters receive the full, unpaginated index.
- `/llms.txt` and `/llms-full.txt` are generated from the same Markdown docs and registry item pages used by the site.

> [!TIP]
> \_cn validates authored registry metadata against schemas directly from [`shadcn/schema`](https://github.com/shadcn-ui/ui/blob/main/packages/shadcn/src/registry/schema.ts) to ensure compatibility.

### Content Negotiation

Human-facing registry URLs support the shadcn CLI's request headers. CLI requests with `Accept: application/vnd.shadcn.v1+json` or `User-Agent: shadcn` receive the shadcn-compliant JSON from the same URL as the human-readable docs page:

- `/registry` returns the registry index JSON.
- `/registry/<name>` and section item pages like `/components/<name>` return item JSON.

All pages also support Markdown content negotiation (inspired by [Fumadocs](https://www.fumadocs.dev/docs/headless/utils/negotiation)). AI clients that request `text/markdown`, `text/x-markdown`, or `text/plain` in the `Accept` header receive the Markdown version of the current page directly, while normal browser requests still receive HTML.

## Checklist

- [ ] Choose a registry name, namespace, domain, and repository URL in `registry/config.ts`.
- [ ] Update or replace the starter docs under `registry/docs`.
- [ ] Update or replace the starter registry items in `registry/items`; use `bun --bun ./scripts/new.ts` to generate new stubs.
- [ ] Run `bun --bun ./scripts/doctor.ts` to verify changes.
- [ ] Run `vp check` and `vp build`.
- [ ] Deploy!
- [ ] Test the install commands with npm, pnpm, yarn, bun, vite+, and deno.
- [ ] Optionally submit your registry to shadcn's [official directory](https://ui.shadcn.com/docs/directory).

## Gotchas

> [!WARNING]
> The docs site uses the local shadcn UI configuration in [`components.json`](components.json); that styling is for this app shell and does **not** affect the published registry items in any way.

## License

[MIT](LICENSE)
