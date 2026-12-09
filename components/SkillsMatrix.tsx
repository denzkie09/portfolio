"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import RadarChart, { type Axis } from "@/components/RadarChart";
import { projects } from "@/lib/projects-data";
import { averageLevel, skillGroups, type Skill } from "@/lib/skills-data";

type Mode = "level" | "years" | "projects";

const MODES: { id: Mode; label: string }[] = [
  { id: "level", label: "Competency level" },
  { id: "years", label: "Years of experience" },
  { id: "projects", label: "Project mapping" },
];

const projectsFor = (skill: string) =>
  projects.filter((p) => p.stack.includes(skill)).map((p) => p.title);

const axes: Axis[] = skillGroups.map((g) => ({
  label: g.group,
  value: averageLevel(g) / 5,
  detail: `${g.group}: ${averageLevel(g).toFixed(1)} / 5 across ${g.skills
    .map((s) => s.name)
    .join(", ")}`,
}));

export default function SkillsMatrix() {
  const [mode, setMode] = useState<Mode>("level");
  const [selectedName, setSelectedName] = useState(
    skillGroups[0].skills[0].name
  );

  const allSkills: Skill[] = skillGroups.flatMap((g) => g.skills);
  const selected =
    allSkills.find((s) => s.name === selectedName) ?? allSkills[0];
  const selectedProjects = projectsFor(selected.name);

  const value = (s: Skill) => {
    if (mode === "level") {
      return (
        <span className="flex gap-0.5" aria-label={`${s.level} out of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`h-2 w-4 rounded-sm ${
                i < s.level ? "bg-primary" : "bg-surface-2"
              }`}
            />
          ))}
        </span>
      );
    }
    if (mode === "years") {
      return (
        <span className="font-mono text-xs text-muted">
          {s.years} {s.years === 1 ? "yr" : "yrs"}
        </span>
      );
    }
    const used = projectsFor(s.name);
    return (
      <span className="max-w-[10rem] truncate text-right font-mono text-xs text-muted">
        {used.length > 0 ? used.join(", ") : "none yet"}
      </span>
    );
  };

  return (
    <div className="space-y-10">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <RadarChart axes={axes} />
        </div>

        <div>
          {/* Toggles */}
          <div
            role="group"
            aria-label="Choose what the skill list shows"
            className="flex flex-wrap gap-2"
          >
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`rounded-full border px-4 py-1.5 font-mono text-sm transition ${
                  mode === m.id
                    ? "border-primary bg-primary/20 text-primary-light"
                    : "border-border text-muted hover:border-primary hover:text-text"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Groups */}
          <div className="mt-6 space-y-4">
            {skillGroups.map((g) => (
              <div
                key={g.group}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-primary-light">
                  {g.group}
                </p>
                <ul className="mt-2">
                  {g.skills.map((s) => {
                    const isSelected = s.name === selected.name;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedName(s.name)}
                          className={`flex w-full items-center justify-between gap-4 rounded-md px-3 py-2 text-left text-sm transition ${
                            isSelected
                              ? "bg-surface-2 text-primary-light"
                              : "text-text hover:bg-surface-2"
                          }`}
                        >
                          <span>{s.name}</span>
                          {value(s)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Code preview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="overflow-hidden rounded-xl border border-border bg-surface"
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-primary-deep" />
            <span className="h-3 w-3 rounded-full bg-primary" />
            <span className="h-3 w-3 rounded-full bg-primary-light" />
            <span className="ml-3 font-mono text-xs text-muted">
              {selected.file}
            </span>
            <span className="ml-auto font-mono text-xs text-primary-light">
              {selected.name}
            </span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-text">
            <code>{selected.snippet}</code>
          </pre>
          <p className="border-t border-border px-4 py-2 font-mono text-xs text-muted">
            {selected.level}/5 · {selected.years}{" "}
            {selected.years === 1 ? "year" : "years"} ·{" "}
            {selectedProjects.length > 0
              ? `used in ${selectedProjects.join(", ")}`
              : "not used in a listed project yet"}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}