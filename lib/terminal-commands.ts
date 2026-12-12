import { about, contact } from "./terminal-data";
import { projects } from "./projects-data";
import { skillGroups } from "./skills-data";

export type Command = {
  description: string;
  run: (args: string[]) => string[];
};

const bar = (level: number) =>
  `[${"#".repeat(level * 2)}${".".repeat(10 - level * 2)}]`;

export const commands: Record<string, Command> = {
  help: {
    description: "List all commands",
    run: () => [
      "Available commands:",
      "",
      ...Object.entries(commands).map(
        ([name, cmd]) => `  ${name.padEnd(10)}${cmd.description}`
      ),
    ],
  },

  about: {
    description: "Short bio and profile",
    run: () => about,
  },

    projects: {
    description: "List my projects",
    run: () =>
      projects.flatMap((p) => [
        p.title,
        `  ${p.summary}`,
        `  stack: ${p.stack.join(", ")}`,
        "",
      ]),
  },

  skills: {
    description: "Show my skills matrix",
    run: () =>
      skillGroups.flatMap((g) => [
        g.group,
        ...g.skills.map((s) => `  ${s.name.padEnd(14)}${bar(s.level)}`),
        "",
      ]),
  },

  contact: {
    description: "How to reach me",
    run: () => [
      `  email   ${contact.email}`,
      `  github  ${contact.github}`,
    ],
  },

  whoami: {
    description: "Who is this?",
    run: () => ["denlie: full-stack developer from Cebu, Philippines"],
  },

  date: {
    description: "Show the current date and time",
    run: () => [new Date().toString()],
  },

  echo: {
    description: "Print text back, e.g. echo hello",
    run: (args) => [args.join(" ")],
  },

  sudo: {
    description: "Try it",
    run: () => [
      "denlie is not in the sudoers file. This incident will be reported.",
    ],
  },

  snake: {
    description: "Play snake (arrow keys or WASD, Esc to quit)",
    run: () => [],
  },

  play: {
    description: "Alias for snake",
    run: () => [],
  },

  clear: {
    description: "Clear the terminal",
    run: () => [],
  },
};