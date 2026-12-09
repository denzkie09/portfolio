"use client";

import { useEffect, useRef, useState } from "react";
import { commands } from "@/lib/terminal-commands";
import { PROMPT } from "@/lib/terminal-data";

type Line = { kind: "input" | "output" | "error"; text: string };

const WELCOME = [
  "Welcome to my interactive terminal.",
  "Type 'help' to see available commands.",
];

const CHIPS = ["help", "about", "projects", "skills", "clear"];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(
    WELCOME.map((text) => ({ kind: "output", text }))
  );
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const trimmed = raw.trim();
    const echo: Line = { kind: "input", text: raw };

    if (!trimmed) {
      setLines((prev) => [...prev, echo]);
      return;
    }

    const [name, ...args] = trimmed.split(/\s+/);
    const key = name.toLowerCase();

    if (key === "clear") {
      setLines([]);
      return;
    }

    if (!Object.hasOwn(commands, key)) {
      setLines((prev) => [
        ...prev,
        echo,
        {
          kind: "error",
          text: `command not found: ${name}. Type 'help' for a list of commands.`,
        },
      ]);
      return;
    }

    const output: Line[] = commands[key]
      .run(args)
      .map((text) => ({ kind: "output", text }));
    setLines((prev) => [...prev, echo, ...output]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    run(input);
    setInput("");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-primary-deep" />
        <span className="h-3 w-3 rounded-full bg-primary" />
        <span className="h-3 w-3 rounded-full bg-primary-light" />
        <span className="ml-3 font-mono text-xs text-muted">
          denlie@dev-portfolio: ~
        </span>
      </div>

      {/* Output + input */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[28rem] overflow-y-auto p-4 font-mono text-sm leading-relaxed"
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre-wrap break-words ${
              line.kind === "error" ? "text-red-400" : "text-text"
            }`}
          >
            {line.kind === "input" && (
              <span className="text-primary-light">{PROMPT} </span>
            )}
            {line.text || "\u00A0"}
          </div>
        ))}

        <form onSubmit={onSubmit} className="flex gap-2">
          <label
            htmlFor="terminal-input"
            className="shrink-0 text-primary-light"
          >
            {PROMPT}
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-text caret-primary outline-none"
          />
        </form>
      </div>

      {/* Mobile shortcut chips */}
      <div className="flex flex-wrap gap-2 border-t border-border p-3">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => run(chip)}
            className="rounded-md border border-border px-3 py-1 font-mono text-xs text-muted transition hover:border-primary hover:text-primary-light"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}