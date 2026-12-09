"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useRef, useState } from "react";
import { experience } from "@/lib/experience-data";

export default function ExperienceTimeline() {
  const [openId, setOpenId] = useState<string | null>(experience[0].id);
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div className="relative">
      {/* Connector line: grey track plus a violet fill that follows scroll */}
      <div
        aria-hidden
        className="absolute bottom-2 left-[15px] top-2 w-px bg-border"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: reduce ? 1 : scrollYProgress, transformOrigin: "top" }}
        className="absolute bottom-2 left-[15px] top-2 w-px bg-primary"
      />

      <ol ref={listRef} className="relative space-y-6 pl-10">
        {experience.map((e) => {
          const open = openId === e.id;
          return (
            <motion.li
              key={e.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              {/* Dot on the line */}
              <span
                aria-hidden
                className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 transition-colors ${
                  open
                    ? "border-primary-light bg-primary"
                    : "border-primary bg-base"
                }`}
              />

              <div
                className={`rounded-xl border bg-surface transition-colors ${
                  open ? "border-primary" : "border-border hover:border-primary"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`panel-${e.id}`}
                  onClick={() => setOpenId(open ? null : e.id)}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded-md bg-surface-2 px-2 py-0.5 text-primary-light">
                        {e.type}
                      </span>
                      <span className="text-muted">{e.period}</span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold">{e.role}</h2>
                    <p className="text-sm text-muted">{e.org}</p>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 font-mono text-lg text-primary-light"
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`panel-${e.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-5 border-t border-border p-5">
                        <p className="text-muted">{e.summary}</p>

                        <ul className="space-y-2 text-sm text-muted">
                          {e.responsibilities.map((r) => (
                            <li key={r} className="flex gap-2">
                              <span className="text-primary">▸</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>

                        {e.impact && e.impact.length > 0 && (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {e.impact.map((m) => (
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
                        )}

                        {e.tech && e.tech.length > 0 && (
                          <ul className="flex flex-wrap gap-2">
                            {e.tech.map((t) => (
                              <li
                                key={t}
                                className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}

                        {e.quote && (
                          <blockquote className="border-l-2 border-primary pl-4 text-sm italic text-muted">
                            “{e.quote.text}”
                            <footer className="mt-2 font-mono text-xs not-italic">
                              {e.quote.author}
                            </footer>
                          </blockquote>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}