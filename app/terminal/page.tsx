import type { Metadata } from "next";
import Terminal from "@/components/Terminal";

export const metadata: Metadata = { title: "Terminal" };

export default function TerminalPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-mono text-sm text-primary-light">~/terminal $ help</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Interactive Terminal
      </h1>
      <p className="mt-4 text-lg text-muted">
        Type a command, or tap a shortcut below the window. Start with{" "}
        <span className="font-mono text-primary-light">help</span>.
      </p>
      <div className="mt-8">
        <Terminal />
      </div>
    </section>
  );
}