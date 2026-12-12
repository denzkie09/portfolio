"use client";

import { useEffect, useState } from "react";

type State =
  | { status: "testing" }
  | { status: "done"; ms: number }
  | { status: "error" };

export default function LatencyPing() {
  const [state, setState] = useState<State>({ status: "testing" });
  const [run, setRun] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const measure = async () => {
      try {
        const samples: number[] = [];
        for (let i = 0; i < 5; i++) {
          const start = performance.now();
          const res = await fetch(`/api/ping?t=${Date.now()}-${i}`, {
            cache: "no-store",
          });
          if (!res.ok) throw new Error("ping failed");
          samples.push(performance.now() - start);
        }
        samples.sort((a, b) => a - b);
        if (!cancelled) {
          setState({ status: "done", ms: Math.round(samples[2]) });
        }
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    };

    void measure();
    return () => {
      cancelled = true;
    };
  }, [run]);

  const dot =
    state.status === "done"
      ? state.ms < 150
        ? "bg-green-400"
        : state.ms < 400
        ? "bg-yellow-400"
        : "bg-red-400"
      : state.status === "error"
      ? "bg-red-400"
      : "bg-primary-light animate-pulse";

  const label =
    state.status === "testing"
      ? "measuring…"
      : state.status === "error"
      ? "unreachable"
      : state.ms < 150
      ? "fast"
      : state.ms < 400
      ? "ok"
      : "slow";

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="font-mono text-xs text-primary-light">
        {"// live connection"}
      </p>
      <div className="mt-3 flex items-center gap-3" aria-live="polite">
        <span className={`h-3 w-3 rounded-full ${dot}`} />
        <p className="text-3xl font-bold">
          {state.status === "done" ? `${state.ms} ms` : "—"}
        </p>
        <span className="font-mono text-xs text-muted">{label}</span>
      </div>
      <p className="mt-2 text-xs text-muted">
        Median round trip from your browser to this site over 5 requests.
      </p>
      <button
        type="button"
        onClick={() => {
          setState({ status: "testing" });
          setRun((r) => r + 1);
        }}
        className="mt-4 rounded-md border border-border px-3 py-1 font-mono text-xs text-muted transition hover:border-primary hover:text-primary-light"
      >
        Run again
      </button>
    </div>
  );
}