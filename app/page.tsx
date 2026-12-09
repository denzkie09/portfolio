import { Suspense } from "react";
import Hero from "@/components/Hero";
import GithubActivity from "@/components/GithubActivity";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Suspense
          fallback={
            <div className="rounded-xl border border-border bg-surface p-6 font-mono text-sm text-muted">
              Loading GitHub activity…
            </div>
          }
        >
          <GithubActivity />
        </Suspense>
      </section>
    </>
  );
}