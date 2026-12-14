export type Category = "Full-Stack" | "Web3" | "Open Source" | "DevOps";

export type CaseStudy = {
  problem: string;
  solution: string;
  role?: string;
  architecture?: string[]; // a left-to-right flow, e.g. ["Browser", "API", "DB"]
  highlights?: string[];
  impact?: { label: string; value: string }[]; // real numbers only
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  stack: string[];
  repo?: string; // GitHub URL, leave out if private
  live?: string; // live site URL, leave out if none
  caseStudy?: CaseStudy;
  image?: { src: string; width: number; height: number; alt: string };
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
    caseStudy: {
      problem:
        "Owning real estate usually takes a large amount of capital, which keeps most people out.",
      solution:
        "A platform where a property is represented as tokens, so many people can each own a fraction of it.",
    },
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
    caseStudy: {
      problem:
        "A plain list of projects doesn't show how I build things, and most portfolios look the same.",
      solution:
        "A portfolio where the demos are the content: a draggable node sandbox, a working command-line terminal, and live GitHub activity.",
      role: "Designed and built the whole site on my own.",
      architecture: [
        "Visitor",
        "Next.js on Vercel",
        "GitHub API (cached 2 hours)",
      ],
      highlights: [
        "The sandbox draws on a requestAnimationFrame loop outside React state, so dragging stays smooth.",
        "GitHub data is fetched on the server and cached, so visitors never hit the API rate limit.",
        "The snake game is lazy-loaded and only downloads when someone runs it.",
      ],
    },
  },
];