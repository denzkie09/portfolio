import type { Metadata } from "next";
import ExperienceList from "@/components/ExperienceList";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader
        title="Experience"
        intro="Where I've worked and studied, newest first. Select a role to see what I did."
      />
      <div className="mt-12">
        <ExperienceList />
      </div>
    </section>
  );
}