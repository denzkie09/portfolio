"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import CaseStudyModal from "@/components/CaseStudyModal";
import {
  categories,
  projects,
  type Category,
  type Project,
} from "@/lib/projects-data";

type Filter = "All" | Category;

export default function ProjectsList() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  // Only offer filters that have at least one project
  const available = categories.filter((c) =>
    projects.some((p) => p.categories.includes(c))
  );
  const filters: Filter[] = ["All", ...available];

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  const linkClass =
    "border-b border-border pb-0.5 text-muted transition-colors hover:border-primary-light hover:text-text";

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-x-6 gap-y-2"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={`border-b-2 pb-1 transition-colors ${
              f === filter
                ? "border-primary-light text-text"
                : "border-transparent text-muted hover:text-text"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-8 border-t border-border">
        {visible.map((p) => (
          <li key={p.slug} className="border-b border-border py-8">
            <div className="grid gap-6 md:grid-cols-[1.2fr_2fr] md:gap-10">
              <div>
                <h2 className="display text-4xl">{p.title}</h2>
                <p className="mt-2 text-sm text-muted">
                  {p.categories.join(" · ")}
                </p>
              </div>

              <div>
                {p.image && (
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="mb-5 h-auto w-full border border-border"
                  />
                )}
                <p className="font-serif text-lg leading-relaxed text-text/85">
                  {p.summary}
                </p>
                <p className="mt-4 text-sm text-muted">{p.stack.join(", ")}</p>

                {(p.caseStudy || p.repo || p.live) && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {p.caseStudy && (
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        className="border-b border-primary-light pb-0.5 text-primary-light transition-colors hover:text-text"
                      >
                        Read the case study →
                      </button>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Code ↗
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Live site ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {selected && (
          <CaseStudyModal
            key={selected.slug}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}