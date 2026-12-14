"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/lib/experience-data";

export default function ExperienceList() {
  const [openId, setOpenId] = useState<string | null>(experience[0].id);

  return (
    <ol className="border-t border-border">
      {experience.map((e) => {
        const open = openId === e.id;
        return (
          <li key={e.id} className="border-b border-border">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`panel-${e.id}`}
              onClick={() => setOpenId(open ? null : e.id)}
              className="grid w-full gap-1 py-6 text-left sm:grid-cols-[11rem_1fr_auto] sm:gap-8"
            >
              <span className="text-sm text-muted sm:pt-2">{e.period}</span>
              <span>
                <span className="display block text-3xl">{e.role}</span>
                <span className="mt-1 block font-serif text-muted">{e.org}</span>
              </span>
              <span aria-hidden className="text-2xl text-primary-light">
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
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-8 sm:grid-cols-[11rem_1fr]">
                    <span className="hidden sm:block" />
                    <div className="max-w-2xl space-y-6 font-serif text-lg leading-relaxed text-text/85">
                      <p>{e.summary}</p>

                      <ul className="list-disc space-y-2 pl-5 marker:text-primary-light">
                        {e.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>

                      {e.impact && e.impact.length > 0 && (
                        <div className="flex flex-wrap gap-x-10 gap-y-4 font-sans">
                          {e.impact.map((m) => (
                            <div key={m.label}>
                              <p className="display text-4xl text-primary-light">
                                {m.value}
                              </p>
                              <p className="text-sm text-muted">{m.label}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {e.tech && e.tech.length > 0 && (
                        <p className="font-sans text-sm text-muted">
                          {e.tech.join(", ")}
                        </p>
                      )}

                      {e.quote && (
                        <blockquote className="border-l-2 border-primary pl-4 italic">
                          “{e.quote.text}”
                          <footer className="mt-2 font-sans text-sm not-italic text-muted">
                            {e.quote.author}
                          </footer>
                        </blockquote>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}