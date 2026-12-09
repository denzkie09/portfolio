"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import CaseStudyModal from "@/components/CaseStudyModal";
import {
  categories,
  projects,
  type Category,
  type Project,
} from "@/lib/projects-data";

type Filter = "All" | Category;

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  // Only show filters that have at least one project
  const available = categories.filter((c) =>
    projects.some((p) => p.categories.includes(c))
  );
  const filters: Filter[] = ["All", ...available];

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  const count = (f: Filter) =>
    f === "All"
      ? projects.length
      : projects.filter((p) => p.categories.includes(f)).length;

  return (
    <div>
      {/* Filter bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 font-mono text-sm transition ${
                active
                  ? "border-primary bg-primary/20 text-primary-light"
                  : "border-border text-muted hover:border-primary hover:text-text"
              }`}
            >
              {f} <span className="opacity-60">{count(f)}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary"
            >
              <div className="flex flex-wrap gap-2">
                {p.categories.map((c) => (
                  <span
                    key={c}
                    className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs text-primary-light"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <h2 className="mt-4 text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              {(p.caseStudy || p.repo || p.live) && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4 font-mono text-sm">
                  {p.caseStudy && (
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className="text-primary-light transition-colors hover:text-text"
                    >
                      Case study →
                    </button>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-primary-light"
                    >
                      Code ↗
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition-colors hover:text-primary-light"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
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