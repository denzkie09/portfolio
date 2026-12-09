import type { Metadata } from "next";
import SkillsMatrix from "@/components/SkillsMatrix";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-sm text-primary-light">~/skills $ cat matrix</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Skills & Tech Matrix
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Hover the radar, switch the view, and click any skill to see a code
        snippet.
      </p>
      <div className="mt-10">
        <SkillsMatrix />
      </div>
    </section>
  );
}