import { renderServerComponent } from "@tanstack/react-start/rsc";
import * as React from "react";

import { highlightCodeToHtml } from "../../lib/registry/highlight.server";
import { cn } from "../../lib/utils";
import { CodeBlock } from "./code-block";

export type MdxContentModule = {
  default?: React.ComponentType<{
    components?: Record<string, unknown>;
  }>;
};

type MdxContentLoader = () => Promise<MdxContentModule>;
export type RenderedMdxContent = Awaited<ReturnType<typeof renderMdxContent>>;

const baseMdxComponents = {
  a: MarkdownLink,
  code: MarkdownInlineCode,
  pre: MarkdownPre,
};

async function renderMdxContent({
  Content,
  components,
}: {
  Content: NonNullable<MdxContentModule["default"]>;
  components?: Record<string, unknown>;
}) {
  return renderServerComponent(<MdxContent Content={Content} components={components} />);
}

export async function renderMdxContentModule(
  loadContent: MdxContentLoader | undefined,
  options: { components?: Record<string, unknown> } = {},
): Promise<RenderedMdxContent | null> {
  if (!loadContent) {
    return null;
  }

  const Content = (await loadContent()).default;

  return Content ? renderMdxContent({ Content, components: options.components }) : null;
}

function MdxContent({
  Content,
  components,
}: {
  Content: NonNullable<MdxContentModule["default"]>;
  components?: Record<string, unknown>;
}) {
  const mdxComponents = components
    ? Object.assign({}, baseMdxComponents, components)
    : baseMdxComponents;

  return (
    <div className="prose prose-sm max-w-none prose-neutral dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-primary prose-p:text-foreground/90 prose-a:font-medium prose-a:text-primary prose-a:underline prose-a:underline-offset-3 prose-blockquote:*:before:content-none prose-blockquote:*:after:content-none prose-strong:text-primary prose-code:rounded-sm prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:text-[0.9em] prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none prose-li:text-foreground/80 prose-hr:border-foreground/20 prose-blockquote:[&_p]:text-foreground/75 [&_table]:!border-[color:var(--border)] [&_td]:!border-[color:var(--border)] [&_th]:!border-[color:var(--border)]">
      <Content components={mdxComponents} />
    </div>
  );
}

function MarkdownLink({ href, ...props }: React.ComponentProps<"a">) {
  const external = href?.startsWith("http://") || href?.startsWith("https://");

  return (
    <a {...props} href={href} {...(external ? { rel: "noreferrer", target: "_blank" } : {})} />
  );
}

function MarkdownInlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      className={cn("rounded bg-muted px-1 py-0.5 font-mono text-[0.875em] font-normal", className)}
      {...props}
    />
  );
}

async function MarkdownPre({ children }: React.ComponentProps<"pre">) {
  return renderMarkdownCodeBlock(children);
}

export async function renderMarkdownCodeBlock(children: React.ReactNode) {
  const child = React.Children.toArray(children).find(React.isValidElement);

  if (!React.isValidElement<CodeElementProps>(child)) {
    return <pre>{children}</pre>;
  }

  const code = getCodeText(child.props.children).replace(/\n$/u, "");
  const language = getMarkdownCodeLanguage(child.props.className);

  return (
    <CodeBlock
      code={code}
      highlightedHtml={await highlightCodeToHtml(code, language ?? "text")}
      className="not-prose my-4"
    />
  );
}

export function DocsCallout({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: React.ReactNode;
}) {
  return (
    <div className="not-prose my-6 rounded-lg border bg-muted/40 p-4 text-sm">
      {title ? <div className="mb-1 font-medium text-foreground">{title}</div> : null}
      <div className="text-muted-foreground [&_p]:leading-6">{children}</div>
    </div>
  );
}

/**
 * Colour chips for a theme's tokens, read live from its CSS variables so they follow the
 * current light or dark mode. `tokens` is a comma-separated list of role names.
 */
export function DocsSwatches({ theme, tokens }: { theme: string; tokens: string }) {
  const names = tokens
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  return (
    <div className="not-prose my-6 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
      {names.map((name) => (
        <div key={name} className="overflow-hidden rounded-lg border bg-card text-xs">
          <div
            className="h-14 border-b"
            style={{ background: `var(--${theme}-${name})` }}
            aria-hidden="true"
          />
          <div className="px-2.5 py-2">
            <div className="font-medium text-foreground">{name}</div>
            <code className="text-[0.7rem] text-muted-foreground">
              --{theme}-{name}
            </code>
          </div>
        </div>
      ))}
    </div>
  );
}

type CodeElementProps = {
  className?: string;
  children?: React.ReactNode;
};

function getMarkdownCodeLanguage(className: string | undefined): string | null {
  return className?.match(/(?:^|\s)language-([^\s]+)/u)?.[1] ?? null;
}

function getCodeText(children: React.ReactNode): string {
  return React.Children.toArray(children).map(getCodeChildText).join("");
}

function getCodeChildText(child: React.ReactNode): string {
  return typeof child === "string" || typeof child === "number" ? String(child) : "";
}
