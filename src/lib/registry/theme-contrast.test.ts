import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vite-plus/test";
import { parse as parseYaml } from "yaml";

/**
 * WCAG 2.2 contrast gates for every theme item in both colour modes.
 * Text pairs must reach 4.5:1 (AA body text); non-text UI pairs (borders,
 * focus rings, meter fills) must reach 3:1.
 */

type Mode = "light" | "dark";
type Pair = [foreground: string, background: string];

const themesDirectory = join(import.meta.dirname, "../../../registry/items/themes");

const sharedTextPairs: Pair[] = [
  ["fg", "bg"],
  ["fg", "surface"],
  ["fg", "surface-2"],
  ["muted", "surface"],
  ["muted", "bg"],
  ["accent-fg", "accent"],
  ["accent-2-fg", "accent-2"],
  ["danger-fg", "danger"],
  ["success-fg", "success"],
];

const sharedUiPairs: Pair[] = [
  ["focus", "bg"],
  ["focus", "surface"],
  ["accent", "surface"],
  ["danger", "surface"],
];

const themeTextPairs: Record<string, Pair[]> = {
  halftone: [
    ["caption-fg", "caption"],
    ["caption-fg", "yellow"],
  ],
  getaway: [
    ["cash", "surface"],
    ["accent", "surface"],
    ["accent-2", "surface"],
    ["danger", "surface"],
  ],
  cathode: [
    ["danger", "surface"],
    ["fg", "band"],
  ],
  grimoire: [
    ["rubric", "surface"],
    ["common", "surface"],
    ["uncommon", "surface"],
    ["rare", "surface"],
    ["epic", "surface"],
    ["legendary", "surface"],
    ["accent-2", "surface"],
  ],
};

const themeUiPairs: Record<string, Pair[]> = {
  halftone: [["line", "surface"]],
  getaway: [
    ["line-strong", "surface"],
    ["gold", "surface"],
    ["health", "surface"],
    ["armor", "surface"],
  ],
  cathode: [["line", "surface"]],
  grimoire: [
    ["line", "surface"],
    ["gold", "surface"],
    ["health", "surface"],
    ["mana", "surface"],
    ["stamina", "surface"],
  ],
};

const themes = readdirSync(themesDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const source = readFileSync(join(themesDirectory, entry.name, "_registry.mdx"), "utf8");
    const frontmatter = /^---\n([\s\S]*?)\n---/u.exec(source)?.[1] ?? "";
    const data: unknown = parseYaml(frontmatter);

    if (!isThemeData(data)) {
      throw new Error(`${entry.name} frontmatter needs a name and light/dark cssVars`);
    }

    return { prefix: data.name.replace(/-theme$/u, ""), cssVars: data.cssVars };
  });

describe("registry theme contrast", () => {
  it("covers every theme item", () => {
    expect(themes.map((theme) => theme.prefix).toSorted()).toEqual(
      Object.keys(themeTextPairs).toSorted(),
    );
  });

  for (const { prefix, cssVars } of themes) {
    for (const mode of ["light", "dark"] as const) {
      const vars = cssVars[mode];
      const read = (role: string) => {
        const value = vars[`${prefix}-${role}`];

        if (!value) {
          throw new Error(`${prefix} ${mode} is missing --${prefix}-${role}`);
        }

        return value;
      };

      const cases = [
        ...[...sharedTextPairs, ...(themeTextPairs[prefix] ?? [])].map((pair) => ({
          pair,
          minimum: 4.5,
        })),
        ...[...sharedUiPairs, ...(themeUiPairs[prefix] ?? [])].map((pair) => ({
          pair,
          minimum: 3,
        })),
      ];

      for (const { pair, minimum } of cases) {
        const [fg, bg] = pair;
        const background = read(bg);

        // Transparent printout bands sit on the surface; measure against it.
        const resolvedBackground = background === "transparent" ? read("surface") : background;

        it(`${prefix} ${mode}: ${fg} on ${bg} >= ${minimum}:1`, () => {
          expect(contrast(read(fg), resolvedBackground)).toBeGreaterThanOrEqual(minimum);
        });
      }
    }
  }
});

function contrast(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].toSorted((x, y) => y - x);

  return (lighter + 0.05) / (darker + 0.05);
}

function luminance(hex: string): number {
  const match = /^#([\da-f]{6})$/iu.exec(hex);

  if (!match) {
    throw new Error(`Contrast pairs must be opaque hex colours, received ${hex}`);
  }

  const channels = [0, 2, 4].map((offset) => {
    const value = Number.parseInt(match[1].slice(offset, offset + 2), 16) / 255;

    return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function isThemeData(
  value: unknown,
): value is { name: string; cssVars: Record<Mode, Record<string, string>> } {
  if (typeof value !== "object" || value === null || !("name" in value) || !("cssVars" in value)) {
    return false;
  }

  const { name, cssVars } = value;

  return (
    typeof name === "string" &&
    typeof cssVars === "object" &&
    cssVars !== null &&
    "light" in cssVars &&
    "dark" in cssVars &&
    [cssVars.light, cssVars.dark].every(
      (vars) =>
        typeof vars === "object" &&
        vars !== null &&
        Object.values(vars).every((color) => typeof color === "string"),
    )
  );
}
