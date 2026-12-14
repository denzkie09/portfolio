export type Skill = {
  name: string; // match the names used in each project's stack so "used in" fills itself
  note?: string; // plain evidence that isn't a listed project
};

export type SkillGroup = {
  group: string;
  blurb: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    group: "Web development",
    blurb: "My main focus, and what I'd like to be hired for.",
    skills: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      {
        name: "Supabase",
        note: "Designed the database schema at The Tech Academy",
      },
    ],
  },
  {
    group: "Also used",
    blurb: "Things I've worked with beyond the web stack.",
    skills: [
      {
        name: "Solidity",
        note: "Wrote the contract logic for a staking platform on Ethereum",
      },
      { name: "Node.js" },
      { name: "Python" },
      { name: "Unity", note: "Built my AR thesis, ARSIM" },
    ],
  },
  {
    group: "Before the code",
    blurb: "Three years of hands-on IT work, 2023 to 2026.",
    skills: [
      { name: "Hardware repair", note: "Freelance, 13 to 20 jobs a month" },
      { name: "Windows", note: "Repairs, OS installs, and upgrades" },
      { name: "Networking", note: "Routers, access points, and cabling" },
    ],
  },
];