"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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

  const heading = "display text-xl text-primary-light";
  const linkClass =
    "border-b border-border pb-0.5 text-muted transition-colors hover:border-primary-light hover:text-text";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{project.categories.join(" · ")}</p>
            <h2 id="case-study-title" className="display mt-1 text-4xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="border border-border px-3 py-1 text-sm text-muted transition hover:border-primary-light hover:text-text"
          >
            Close
          </button>
        </div>

        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 672px) 640px, 100vw"
            className="mt-6 h-auto w-full border border-border"
          />
        )}

        <div className="mt-6 space-y-7 font-serif text-lg leading-relaxed text-text/85">
          <section>
            <h3 className={heading}>The problem</h3>
            <p className="mt-2">{cs.problem}</p>
          </section>

          <section>
            <h3 className={heading}>What I built</h3>
            <p className="mt-2">{cs.solution}</p>
          </section>

          {cs.role && (
            <section>
              <h3 className={heading}>My part</h3>
              <p className="mt-2">{cs.role}</p>
            </section>
          )}

          {cs.architecture && cs.architecture.length > 0 && (
            <section>
              <h3 className={heading}>How it fits together</h3>
              <div className="mt-3 flex flex-wrap items-center gap-2 font-sans text-sm">
                {cs.architecture.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    {i > 0 && <span className="text-primary-light">→</span>}
                    <span className="border border-border bg-surface-2 px-3 py-1.5">
                      {step}
                    </span>
                  </span>
                ))}
              </div>
            </section>
          )}

          {cs.highlights && cs.highlights.length > 0 && (
            <section>
              <h3 className={heading}>Worth noting</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-primary-light">
                {cs.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
          )}

          {cs.impact && cs.impact.length > 0 && (
            <section>
              <h3 className={heading}>Results</h3>
              <div className="mt-3 grid gap-3 font-sans sm:grid-cols-3">
                {cs.impact.map((m) => (
                  <div key={m.label} className="border border-border bg-surface-2 p-4">
                    <p className="display text-3xl text-primary-light">{m.value}</p>
                    <p className="mt-1 text-sm text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h3 className={heading}>Built with</h3>
            <p className="mt-2 font-sans text-base text-muted">
              {project.stack.join(", ")}
            </p>
          </section>

          {(project.repo || project.live) && (
            <div className="flex gap-6 border-t border-border pt-5 font-sans text-base">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Code ↗
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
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
      </motion.div>
    </motion.div>
  );
}