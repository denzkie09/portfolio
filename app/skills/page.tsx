import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { projects } from "@/lib/projects-data";
import { skillGroups } from "@/lib/skills-data";

export const metadata: Metadata = { title: "Skills" };

const usedIn = (skill: string) =>
  projects.filter((p) => p.stack.includes(skill)).map((p) => p.title);

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <PageHeader
        title="Skills"
        intro="No self-scored bars. This is what I work with, and where you can see it in use."
      />

      <div className="mt-12 space-y-14">
        {skillGroups.map((g) => (
          <div
            key={g.group}
            className="grid gap-6 border-t border-border pt-8 md:grid-cols-[1fr_2fr] md:gap-10"
          >
            <div>
              <h2 className="display text-3xl">{g.group}</h2>
              <p className="mt-2 font-serif text-muted">{g.blurb}</p>
            </div>

            <ul>
              {g.skills.map((s) => {
                const used = usedIn(s.name);
                const evidence = [
                  used.length > 0 ? `Used in ${used.join(", ")}` : null,
                  s.note ?? null,
                ]
                  .filter(Boolean)
                  .join(". ");

                return (
                  <li
                    key={s.name}
                    className="grid gap-1 border-b border-border py-4 sm:grid-cols-[1fr_2fr] sm:gap-6"
                  >
                    <span className="display text-2xl">{s.name}</span>
                    <span className="font-serif text-muted">{evidence}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}