"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { commands } from "@/lib/terminal-commands";
import { PROMPT } from "@/lib/terminal-data";

const SnakeGame = dynamic(() => import("@/components/SnakeGame"), {
  ssr: false,
  loading: () => (
    <p className="font-mono text-sm text-muted">Loading game…</p>
  ),
});

type Line = { kind: "input" | "output" | "error"; text: string };

const WELCOME = [
  "+---------------------------+",
  "|  John Denlie Pahang       |",
  "|  Full-stack developer     |",
  "+---------------------------+",
  "",
  "Type 'help' to see available commands.",
  "Tip: Tab autocompletes, and the Up/Down arrows browse your history.",
];

const CHIPS = ["help", "about", "projects", "skills", "contact", "snake", "clear"];

function commonPrefix(words: string[]) {
  let prefix = words[0] ?? "";
  for (const w of words) {
    while (!w.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(
    WELCOME.map((text) => ({ kind: "output", text }))
  );
  const [input, setInput] = useState("");
  const [game, setGame] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const historyRef = useRef<string[]>([]);
  const cursorRef = useRef(-1); // -1 means "not browsing history"
  const draftRef = useRef("");

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const exitGame = (score: number) => {
    setGame(false);
    setLines((prev) => [
      ...prev,
      { kind: "output", text: `Game ended. Final score: ${score}` },
    ]);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const run = (raw: string) => {
    const trimmed = raw.trim();
    const echo: Line = { kind: "input", text: raw };

    if (!trimmed) {
      setLines((prev) => [...prev, echo]);
      return;
    }

    const history = historyRef.current;
    if (history[history.length - 1] !== trimmed) history.push(trimmed);

    const [name, ...args] = trimmed.split(/\s+/);
    const key = name.toLowerCase();

    if (key === "clear") {
      setLines([]);
      return;
    }

    if (key === "snake" || key === "play") {
      setLines((prev) => [
        ...prev,
        echo,
        {
          kind: "output",
          text: "Starting snake. Arrow keys or WASD to move, Esc to quit.",
        },
      ]);
      setGame(true);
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
    cursorRef.current = -1;
    draftRef.current = "";
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const history = historyRef.current;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      if (cursorRef.current === -1) {
        draftRef.current = input;
        cursorRef.current = history.length - 1;
      } else {
        cursorRef.current = Math.max(0, cursorRef.current - 1);
      }
      setInput(history[cursorRef.current]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursorRef.current === -1) return;
      if (cursorRef.current >= history.length - 1) {
        cursorRef.current = -1;
        setInput(draftRef.current);
      } else {
        cursorRef.current += 1;
        setInput(history[cursorRef.current]);
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const value = input.toLowerCase();
      if (!value || value.includes(" ")) return;

      const matches = Object.keys(commands).filter((c) => c.startsWith(value));
      if (matches.length === 0) return;

      if (matches.length === 1) {
        setInput(matches[0]);
        return;
      }

      const prefix = commonPrefix(matches);
      if (prefix.length > value.length) {
        setInput(prefix);
      } else {
        setLines((prev) => [
          ...prev,
          { kind: "input", text: input },
          { kind: "output", text: matches.join("   ") },
        ]);
      }
      return;
    }

    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-primary-deep" />
        <span className="h-3 w-3 rounded-full bg-primary" />
        <span className="h-3 w-3 rounded-full bg-primary-light" />
        <span className="ml-3 font-mono text-xs text-muted">
          {game ? "snake.exe" : "denlie@dev-portfolio: ~"}
        </span>
      </div>

      {game ? (
        <div className="flex min-h-[28rem] items-center justify-center p-4">
          <SnakeGame onExit={exitGame} />
        </div>
      ) : (
        <>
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
                onKeyDown={onKeyDown}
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
        </>
      )}
    </div>
  );
}