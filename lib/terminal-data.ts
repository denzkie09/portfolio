export const PROMPT = "denlie@dev-portfolio:~$";

export const about = [
  "John Denlie Pahang",
  "Computer Engineering graduate from the University of Cebu, based in Cebu, Philippines.",
  "Full-stack developer building modern web apps, with Web3 experience",
  "and a growing interest in game development.",
];

export const projects: { name: string; description: string; stack?: string }[] = [
  {
    name: "BlockEstate",
    description: "Fractional real estate tokenization platform.",
    stack: "React, TypeScript, Supabase, Solidity",
  },
  {
    name: "Ticket Chain",
    description: "Blockchain-based ticketing platform.",
  },
  {
    name: "Questlog",
    description: "Blockchain project built for the Lisk Hackathon.",
  },
];

export const skillGroups: {
  group: string;
  skills: { name: string; level: number }[];
}[] = [
  {
    group: "Frontend",
    skills: [
      { name: "Next.js", level: 4 },
      { name: "React", level: 4 },
      { name: "TypeScript", level: 4 },
      { name: "Tailwind CSS", level: 5 },
    ],
  },
  {
    group: "Backend",
    skills: [
      { name: "Node.js", level: 3 },
      { name: "Supabase", level: 4 },
      { name: "Python", level: 3 },
    ],
  },
  {
    group: "Web3",
    skills: [{ name: "Solidity", level: 3 }],
  },
];

export const contact = {
  email: "johndenlietitopahang@gmail.com",
  github: "https://github.com/denzkie09",
};