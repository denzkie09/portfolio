"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COMMAND = "npm run explore";

export default function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-24">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Hi, I&apos;m <span className="text-primary-light">John Denlie.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          Full-stack developer building modern web applications with clean code
          and interactive experiences.
        </p>

        {/* CLI prompt */}
        <div className="mt-8 inline-flex items-center rounded-lg border border-border bg-surface px-4 py-2 font-mono text-sm">
          <span className="text-primary-light">~/portfolio</span>
          <span className="mx-2 text-muted">$</span>
          <span>{typed}</span>
          <span className="caret ml-0.5 inline-block h-4 w-2 bg-primary" />
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-white shadow-lg shadow-primary/30 transition hover:bg-primary-deep"
          >
            View projects
          </Link>
          <Link
            href="/terminal"
            className="rounded-lg border border-border px-6 py-3 font-medium transition hover:border-primary hover:text-primary-light"
          >
            Open terminal
          </Link>
        </div>

        {/* Sandbox placeholder (built in Week 2) */}
        <div className="mt-16 flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-surface/50 font-mono text-sm text-muted">
          Interactive sandbox coming in Week 2
        </div>
      </div>
    </section>
  );
}