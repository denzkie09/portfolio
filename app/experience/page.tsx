import type { Metadata } from "next";
import ExperienceTimeline from "@/components/ExperienceTimeline";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="font-mono text-sm text-primary-light">~/experience $ git log</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Experience & Timeline
      </h1>
      <p className="mt-4 text-lg text-muted">
        Where I&apos;ve worked and studied. Click a card to expand it.
      </p>
      <div className="mt-12">
        <ExperienceTimeline />
      </div>
    </section>
  );
}