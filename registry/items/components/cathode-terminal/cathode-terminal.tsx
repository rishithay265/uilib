"use client";

import { cn } from "cn";
import * as React from "react";

type CathodeTerminalLineKind = "input" | "output" | "error" | "system";

type CathodeTerminalLine = {
  text: string;
  kind?: CathodeTerminalLineKind;
};

type CathodeTerminalProps = Omit<React.ComponentProps<"div">, "title"> & {
  lines: CathodeTerminalLine[];
  title?: React.ReactNode;
  /** Prompt glyph for input lines and the command field. */
  prompt?: string;
  /** Milliseconds per character for the typewriter. 0 prints instantly; so does reduced motion. */
  typeSpeed?: number;
  /** When set, a command field is shown and each submitted line is passed here. */
  onCommand?: (command: string) => void;
};

const kindClasses: Record<CathodeTerminalLineKind, string> = {
  input: "text-cathode-fg",
  output: "text-cathode-fg/85",
  error: "text-cathode-danger",
  system: "text-cathode-muted",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function LineText({ line, prompt }: { line: CathodeTerminalLine; prompt: string }) {
  return (
    <>
      {line.kind === "input" ? <span className="text-cathode-muted">{prompt} </span> : null}
      {line.kind === "error" ? <span>ERR: </span> : null}
      {line.text}
    </>
  );
}

/**
 * A phosphor terminal session. New lines type themselves out; only finished lines join the
 * `log` region, so screen readers hear each line once instead of every keystroke.
 */
function CathodeTerminal({
  className,
  lines,
  title = "TTY-0",
  prompt = ">",
  typeSpeed = 18,
  onCommand,
  ...props
}: CathodeTerminalProps) {
  const reducedMotion = usePrefersReducedMotion();
  const instant = reducedMotion || typeSpeed <= 0;
  const [typed, setTyped] = React.useState({ lines: 0, chars: 0 });
  const shown = instant ? { lines: lines.length, chars: 0 } : typed;
  const [command, setCommand] = React.useState("");
  const scroller = React.useRef<HTMLDivElement>(null);
  const inputId = React.useId();

  React.useEffect(() => {
    if (instant || typed.lines >= lines.length) {
      return undefined;
    }
    const current = lines[typed.lines]?.text ?? "";
    const timer = window.setTimeout(
      () => {
        setTyped((state) =>
          state.chars >= current.length
            ? { lines: state.lines + 1, chars: 0 }
            : { lines: state.lines, chars: state.chars + 1 },
        );
      },
      typed.chars >= current.length ? typeSpeed * 8 : typeSpeed,
    );
    return () => window.clearTimeout(timer);
  }, [instant, lines, typed, typeSpeed]);

  // Keep the newest line in view after every render.
  React.useEffect(() => {
    const element = scroller.current;
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  });

  const typing = shown.lines < lines.length ? lines[shown.lines] : undefined;

  return (
    <div
      data-slot="cathode-terminal"
      className={cn(
        "cathode-screen flex flex-col border-2 border-double border-cathode-line font-cathode-body text-sm text-cathode-fg",
        className,
      )}
      {...props}
    >
      <div className="relative z-[2] flex items-center justify-between cathode-inverse px-3 py-0.5 cathode-label text-base">
        <span>{title}</span>
        <span aria-hidden="true">{typing ? "BUSY" : "READY"}</span>
      </div>
      <div
        ref={scroller}
        className="relative z-[2] max-h-72 min-h-40 flex-1 overflow-y-auto px-3 py-2 leading-relaxed cathode-glow"
      >
        <div
          role="log"
          aria-live="polite"
          aria-label={typeof title === "string" ? title : "Terminal"}
        >
          {lines.slice(0, shown.lines).map((line, index) => (
            <p
              // oxlint-disable-next-line react/no-array-index-key -- The transcript is append-only and lines may repeat; position is their identity.
              key={index}
              className={cn("break-words whitespace-pre-wrap", kindClasses[line.kind ?? "output"])}
            >
              <LineText line={line} prompt={prompt} />
            </p>
          ))}
        </div>
        {typing ? (
          <p
            aria-hidden="true"
            className={cn("break-words whitespace-pre-wrap", kindClasses[typing.kind ?? "output"])}
          >
            <LineText
              line={{ ...typing, text: typing.text.slice(0, shown.chars) }}
              prompt={prompt}
            />
            <span className="ml-px inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] bg-current" />
          </p>
        ) : null}
        {onCommand && !typing ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const value = command.trim();
              if (value) {
                onCommand(value);
                setCommand("");
              }
            }}
          >
            <label htmlFor={inputId} className="text-cathode-muted">
              <span aria-hidden="true">{prompt}</span>
              <span className="sr-only">Command</span>
            </label>
            <input
              id={inputId}
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="peer min-w-0 flex-1 bg-transparent text-cathode-fg caret-transparent outline-none"
            />
            <span
              aria-hidden="true"
              data-cathode-motion=""
              className="h-[1.1em] w-[0.6em] bg-current opacity-0 peer-focus:opacity-100 peer-focus:motion-safe:animate-[cathode-blink_1s_steps(1)_infinite]"
            />
          </form>
        ) : null}
      </div>
    </div>
  );
}

export {
  CathodeTerminal,
  type CathodeTerminalLine,
  type CathodeTerminalLineKind,
  type CathodeTerminalProps,
};
