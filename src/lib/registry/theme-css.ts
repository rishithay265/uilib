/**
 * Serializes the `cssVars` and `css` fields of registry theme items into a
 * stylesheet for the docs app.
 *
 * The shadcn CLI writes these same fields into a consumer's global CSS file on
 * install. The docs site needs the identical tokens to render previews, so the
 * theme items stay the single source of truth and this module mirrors the
 * CLI's layout: `theme` vars go into `@theme inline`, `light` vars into
 * `:root`, `dark` vars into `.dark`, and `css` rules are emitted verbatim.
 */

type CssVarGroups = {
  theme?: Record<string, string>;
  light?: Record<string, string>;
  dark?: Record<string, string>;
};

export type CssRuleTree = {
  [key: string]: string | CssRuleTree;
};

export type RegistryThemeCssSource = {
  name: string;
  cssVars?: CssVarGroups;
  css?: CssRuleTree;
};

export const registryThemeCssBanner =
  "/* Generated from the registry:theme items in registry/items/themes. Do not edit by hand. */";

export function createRegistryThemeCss(items: readonly RegistryThemeCssSource[]): string {
  const sorted = [...items].toSorted((a, b) => a.name.localeCompare(b.name));
  const imports: string[] = [];
  const theme: string[] = [];
  const blocks: string[] = [];

  for (const item of sorted) {
    for (const [key, value] of Object.entries(item.css ?? {})) {
      if (key.startsWith("@import ") && isEmptyRule(value)) {
        const statement = `${key};`;

        if (!imports.includes(statement)) {
          imports.push(statement);
        }
      }
    }
  }

  for (const item of sorted) {
    const groups = item.cssVars ?? {};
    const themeVars = Object.entries(groups.theme ?? {});

    if (themeVars.length > 0) {
      theme.push(
        `  /* ${item.name} */`,
        ...themeVars.map(([key, value]) => `  ${toVar(key)}: ${value};`),
      );
    }

    if (groups.light && Object.keys(groups.light).length > 0) {
      blocks.push(`/* ${item.name} */\n${serializeVarBlock(":root", groups.light)}`);
    }

    if (groups.dark && Object.keys(groups.dark).length > 0) {
      blocks.push(serializeVarBlock(".dark", groups.dark));
    }

    for (const [key, value] of Object.entries(item.css ?? {})) {
      if (key.startsWith("@import ")) {
        continue;
      }

      blocks.push(serializeRule(key, value, 0));
    }
  }

  return [
    registryThemeCssBanner,
    ...imports,
    "",
    theme.length > 0 ? `@theme inline {\n${theme.join("\n")}\n}` : "",
    "",
    blocks.join("\n\n"),
    "",
  ]
    .join("\n")
    .replace(/\n{3,}/gu, "\n\n");
}

function serializeVarBlock(selector: string, vars: Record<string, string>): string {
  const body = Object.entries(vars)
    .map(([key, value]) => `  ${toVar(key)}: ${value};`)
    .join("\n");

  return `${selector} {\n${body}\n}`;
}

function serializeRule(selector: string, value: string | CssRuleTree, depth: number): string {
  const indent = "  ".repeat(depth);

  if (typeof value === "string") {
    return `${indent}${selector}: ${value};`;
  }

  if (isEmptyRule(value)) {
    // `@apply foo` and other bodiless at-rules are written as statements.
    return `${indent}${selector};`;
  }

  const children = Object.entries(value).map(([key, child]) =>
    serializeRule(key, child, depth + 1),
  );

  return `${indent}${selector} {\n${children.join("\n")}\n${indent}}`;
}

function isEmptyRule(value: string | CssRuleTree): boolean {
  return typeof value === "object" && Object.keys(value).length === 0;
}

function toVar(key: string): string {
  return key.startsWith("--") ? key : `--${key}`;
}
