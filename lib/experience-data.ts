export type EntryType = "Work" | "Internship" | "Community" | "Education";

export type ExperienceEntry = {
  id: string;
  type: EntryType;
  role: string;
  org: string;
  period: string;
  summary: string;
  responsibilities: string[];
  impact?: { label: string; value: string }[]; // real numbers only
  tech?: string[];
  quote?: { text: string; author: string }; // only add a real recommendation
};

// Newest first. Edit anything here, especially the tech lists.
export const experience: ExperienceEntry[] = [
  {
    id: "tech-academy",
    type: "Work",
    role: "Full Stack Developer",
    org: "The Tech Academy",
    period: "Jul 2025 – May 2026",
    summary:
      "Built a real estate staking platform integrated with blockchain on the Ethereum mainnet.",
    responsibilities: [
      "Owned the front end: interface changes and new features.",
      "Wrote all of the smart contract logic: staking, unstaking, APR yield, token handling, and property staking.",
      "Optimized gas fees in the contracts.",
      "Designed the Supabase Postgres schema and the data handling behind it.",
    ],
    tech: ["Solidity", "Ethereum", "Supabase", "PostgreSQL"],
  },
  {
    id: "savoy",
    type: "Internship",
    role: "IT Intern",
    org: "Savoy Hotel Mactan",
    period: "Jun – Aug 2024",
    summary:
      "Gave technical support to hotel staff across every department, mostly by phone.",
    responsibilities: [
      "Fixed printer errors and no-internet network faults.",
      "Installed operating systems and SSD upgrades on older computers and laptops.",
      "Repaired corrupted drives and answered how-to questions from staff.",
      "Observed how the hotel's point-of-sale system is supported to learn how it is maintained.",
    ],
    impact: [{ label: "Hotel departments supported", value: "All" }],
    tech: ["Windows", "Networking", "Hardware"],
  },
  {
    id: "moderator",
    type: "Community",
    role: "Community Moderator (part-time, remote)",
    org: "K1ng's Dominion Discord",
    period: "Apr 2024 – Sep 2025",
    summary:
      "Helped run a Discord community: moderation, member support, and events.",
    responsibilities: [
      "Moderated the server and handled member questions and issues.",
      "Helped plan and run community events.",
    ],
    impact: [{ label: "Server members", value: "100+" }],
  },
  {
    id: "freelance",
    type: "Work",
    role: "Freelance IT Technician",
    org: "Self-employed",
    period: "2023 – 2026",
    summary:
      "Ran my own repair and support work for households, mostly through word of mouth.",
    responsibilities: [
      "Repaired hardware and software problems and installed operating systems.",
      "Troubleshot network and Wi-Fi issues, and set up routers, access points, and cabling.",
      "Provided remote support, and handled repeat clients for upgrades and new hardware or software.",
    ],
    impact: [
      { label: "Jobs per month", value: "13–20" },
      { label: "New clients came from", value: "Referrals" },
    ],
    tech: ["Windows", "Networking", "Hardware"],
  },
  {
    id: "education",
    type: "Education",
    role: "Computer Engineering",
    org: "University of Cebu",
    period: "2021 – 2026",
    summary:
      "Thesis: AR Computer Assembly Simulation, an augmented reality app for practicing computer assembly and disassembly.",
    responsibilities: [
      "Built the thesis app in Unity, letting users simulate assembling and taking apart a computer.",
    ],
    tech: ["Unity", "AR"],
  },
];