import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-sm text-primary-light">~/projects $ ls</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Projects & Case Studies
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Things I&apos;ve built, from full-stack apps to Web3 projects. Filter by
        category.
      </p>
      <div className="mt-10">
        <ProjectsGrid />
      </div>
    </section>
  );
}