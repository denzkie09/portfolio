export const PROMPT = "denlie@dev-portfolio:~$";

export const about = [
  "John Denlie Pahang, web developer in Cebu, Philippines.",
  "Computer Engineering graduate from the University of Cebu.",
  "I spent three years repairing computers and setting up networks,",
  "then taught myself the web stack: Next.js, TypeScript, Supabase.",
  "I've also written smart contracts for an Ethereum staking platform.",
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