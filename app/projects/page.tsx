import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectsList from "@/components/ProjectsList";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader
        title="Projects"
        intro="Full-stack web apps, and a few projects that involve smart contracts. Filter by category, or read the case study where there is one."
      />
      <div className="mt-12">
        <ProjectsList />
      </div>
    </section>
  );
}