import Link from "next/link";
import { projects } from "@/lib/projects-data";

export default function SelectedWork() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex items-end justify-between border-b border-border pb-4">
        <h2 className="display text-4xl sm:text-5xl">Selected work</h2>
        <Link
          href="/projects"
          className="text-sm text-muted transition-colors hover:text-text"
        >
          All projects →
        </Link>
      </div>

      <ul>
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-border">
            <Link
              href="/projects"
              className="group grid gap-2 py-6 sm:grid-cols-[1fr_2fr_auto] sm:items-baseline sm:gap-8"
            >
              <span className="display text-3xl transition-colors group-hover:text-primary-light">
                {p.title}
              </span>
              <span className="font-serif text-muted">{p.summary}</span>
              <span className="text-sm text-muted">
                {p.categories.join(" · ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}