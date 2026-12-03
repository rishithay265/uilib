import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

import { parse as parseYaml } from "yaml";

import { createRegistryThemeCss, type RegistryThemeCssSource } from "./theme-css.ts";

const themesDirectory = "registry/items/themes";
export const registryThemeCssOutputPath = "src/styles/registry-themes.css";

/** Reads every `registry:theme` item and renders the docs-app stylesheet. */
export function renderRegistryThemeCss(root: string): string {
  return createRegistryThemeCss(readRegistryThemeSources(root));
}

/** Writes the generated stylesheet, touching the file only when it changed. */
export function syncRegistryThemeCss(root: string): boolean {
  const outputPath = join(root, registryThemeCssOutputPath);
  const css = renderRegistryThemeCss(root);

  if (existsSync(outputPath) && readFileSync(outputPath, "utf8") === css) {
    return false;
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, css);

  return true;
}

export function isRegistryThemeSourcePath(root: string, file: string): boolean {
  const path = relative(root, file).replace(/\\/gu, "/");

  return path.startsWith(`${themesDirectory}/`) && path.endsWith("/_registry.mdx");
}

function readRegistryThemeSources(root: string): RegistryThemeCssSource[] {
  const directory = join(root, themesDirectory);

  if (!existsSync(directory)) {
    return [];
  }

  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(directory, entry.name, "_registry.mdx"))
    .filter((path) => existsSync(path))
    .map((path) => parseThemeFrontmatter(path, readFileSync(path, "utf8")));
}

function parseThemeFrontmatter(path: string, source: string): RegistryThemeCssSource {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(source);

  if (!match) {
    throw new Error(`Theme item ${path} is missing YAML frontmatter.`);
  }

  const data = parseYaml(match[1]) as Partial<RegistryThemeCssSource> & { type?: string };

  if (typeof data.name !== "string") {
    throw new Error(`Theme item ${path} is missing a name.`);
  }

  return { name: data.name, cssVars: data.cssVars, css: data.css };
}
