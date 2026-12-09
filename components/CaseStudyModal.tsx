"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects-data";

export default function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const cs = project.caseStudy;

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  if (!cs) return null;

  const heading = "font-mono text-xs uppercase tracking-wider text-primary-light";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap gap-2">
              {project.categories.map((c) => (
                <span
                  key={c}
                  className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs text-primary-light"
                >
                  {c}
                </span>
              ))}
            </div>
            <h2 id="case-study-title" className="mt-3 text-2xl font-bold">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-md border border-border px-3 py-1 font-mono text-sm text-muted transition hover:border-primary hover:text-primary-light"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <section>
            <h3 className={heading}>Problem</h3>
            <p className="mt-2 text-muted">{cs.problem}</p>
          </section>

          <section>
            <h3 className={heading}>Solution</h3>
            <p className="mt-2 text-muted">{cs.solution}</p>
          </section>

          {cs.role && (
            <section>
              <h3 className={heading}>My role</h3>
              <p className="mt-2 text-muted">{cs.role}</p>
            </section>
          )}

          {cs.architecture && cs.architecture.length > 0 && (
            <section>
              <h3 className={heading}>Architecture</h3>
              <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-sm">
                {cs.architecture.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    {i > 0 && <span className="text-primary">→</span>}
                    <span className="rounded-md border border-border bg-surface-2 px-3 py-1.5">
                      {step}
                    </span>
                  </span>
                ))}
              </div>
            </section>
          )}

          {cs.highlights && cs.highlights.length > 0 && (
            <section>
              <h3 className={heading}>Highlights</h3>
              <ul className="mt-2 space-y-2 text-muted">
                {cs.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-primary">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {cs.impact && cs.impact.length > 0 && (
            <section>
              <h3 className={heading}>Impact</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {cs.impact.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-border bg-surface-2 p-4"
                  >
                    <p className="text-2xl font-bold text-primary-light">
                      {m.value}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h3 className={heading}>Tech stack</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {s}
                </li>
              ))}
            </ul>
          </section>

          {(project.repo || project.live) && (
            <div className="flex gap-4 border-t border-border pt-4 font-mono text-sm">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary-light"
                >
                  Code ↗
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-primary-light"
                >
                  Live ↗
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}