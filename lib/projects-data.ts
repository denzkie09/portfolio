export type Category = "Full-Stack" | "Web3" | "Open Source" | "DevOps";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  stack: string[];
  repo?: string; // GitHub URL, leave out if private
  live?: string; // live site URL, leave out if none
};

export const categories: Category[] = [
  "Full-Stack",
  "Web3",
  "Open Source",
  "DevOps",
];

// Edit these entries to match your real projects.
export const projects: Project[] = [
  {
    slug: "blockestate",
    title: "BlockEstate",
    summary:
      "Fractional real estate tokenization platform where property ownership is split into tokens.",
    categories: ["Full-Stack", "Web3"],
    stack: ["React", "TypeScript", "Supabase", "Solidity"],
  },
  {
    slug: "ticket-chain",
    title: "Ticket Chain",
    summary: "Ticketing platform built around blockchain.",
    categories: ["Full-Stack", "Web3"],
    stack: ["Next.js", "TypeScript", "Solidity"],
  },
  {
    slug: "questlog",
    title: "Questlog",
    summary: "Blockchain project built with a team for the Lisk Hackathon.",
    categories: ["Web3"],
    stack: ["TypeScript", "Solidity"],
  },
  {
    slug: "portfolio",
    title: "Interactive Portfolio",
    summary:
      "This site: a canvas node sandbox, an in-browser terminal with a snake game, and live GitHub data.",
    categories: ["Full-Stack", "Open Source"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Canvas"],
    repo: "https://github.com/denzkie09/portfolio",
  },
];