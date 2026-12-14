export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Stop = {
  id: string;
  label: string;
  period: string;
  title: string;
  body: string[];
  photos?: Photo[];
  link?: { href: string; text: string };
  hub?: boolean;
  desktop: { x: number; y: number }; // position as a fraction of the canvas
  mobile: { x: number; y: number };
};

export const stops: Stop[] = [
  {
    id: "repair",
    label: "Repair bench",
    period: "2023–2026",
    title: "Fixing computers for households in Cebu",
    body: [
      "I started out repairing hardware and software for households around Cebu: repairs, OS installs, and upgrades, all on Windows machines.",
      "Most clients found me by word of mouth, and repeat clients mostly came back for upgrades or help with new hardware and software. At my busiest it was 13 to 20 jobs a month.",
    ],
    desktop: { x: 0.1, y: 0.7 },
    mobile: { x: 0.28, y: 0.07 },
  },
  {
    id: "networks",
    label: "Networks",
    period: "2024",
    title: "Routers, access points, and a hotel help desk",
    body: [
      "Beyond repairs, I set up routers, access points, and cabling, and fixed Wi-Fi and no-internet problems for clients.",
      "In summer 2024 I was an IT intern at Savoy Hotel Mactan, supporting staff in every department, mostly by phone: printer errors, network faults, operating system installs, SSD upgrades on older machines, and corrupted drives.",
    ],
    desktop: { x: 0.27, y: 0.32 },
    mobile: { x: 0.7, y: 0.22 },
  },
  {
    id: "thesis",
    label: "AR thesis",
    period: "2025",
    title: "ARSIM: learning PC assembly in augmented reality",
    body: [
      "My thesis was ARSIM, an augmented reality app built in Unity that teaches PC assembly and disassembly. Users follow step-by-step instructions with 3D models of parts like the CPU, GPU, and RAM, overlaid on the real world.",
      "It uses image tracking to anchor the parts and runs on a smartphone camera.",
    ],
    photos: [
      {
        src: "/images/arsim-thesis-2025-06.webp",
        width: 1100,
        height: 1460,
        alt: "Five people standing around the purple ARSIM thesis banner on augmented reality PC assembly and disassembly",
        caption: "ARSIM thesis, June 13, 2025",
      },
    ],
    desktop: { x: 0.44, y: 0.72 },
    mobile: { x: 0.28, y: 0.38 },
  },
  {
    id: "web",
    label: "Web apps",
    period: "now",
    title: "Web development is my focus",
    body: [
      "I build with Next.js, TypeScript, Tailwind CSS, and Supabase, and deploy on Vercel. Most of what I have made is full-stack: interfaces, databases, and the code in between.",
      "BlockEstate, Ticket Chain, and this site are the projects I would point you to first.",
    ],
    link: { href: "/projects", text: "See the projects" },
    hub: true,
    desktop: { x: 0.64, y: 0.42 },
    mobile: { x: 0.68, y: 0.54 },
  },
  {
    id: "contracts",
    label: "Smart contracts",
    period: "2025–26",
    title: "Contract logic for a staking platform",
    body: [
      "At The Tech Academy (July 2025 to May 2026) I worked mostly on the front end of a real estate staking platform on Ethereum, and I also wrote all of the smart contract logic: staking, unstaking, APR yield, token handling, and gas optimization.",
      "I designed the Supabase database behind it as well.",
    ],
    photos: [
      {
        src: "/images/ethph-workshop-laptop-2025-07.webp",
        width: 1600,
        height: 901,
        alt: "Four people gathered around a laptop at the ETH PH blockchain workshop in iHub Cebu",
        caption: "ETH PH blockchain workshop, iHub Cebu, July 28, 2025",
      },
    ],
    desktop: { x: 0.87, y: 0.18 },
    mobile: { x: 0.28, y: 0.72 },
  },
  {
    id: "community",
    label: "Community",
    period: "2024–now",
    title: "Learning and teaching with local developers",
    body: [
      "I am a member of Ethereum Philippines and active in Web3 Cebu. I have been to meetups and workshops, taken part in two rounds of the Lisk hackathon, and moderated a Discord community of 100+ members.",
      "I also teach: I ran a three-day blockchain workshop for 30 Computer Engineering students at the University of Cebu.",
    ],
    photos: [
      {
        src: "/images/blockchain-seminar-talk-2025-05.webp",
        width: 1600,
        height: 1200,
        alt: "A speaker presenting a slide titled How Blockchain Works to a classroom",
        caption: "Blockchain seminar, University of Cebu, May 10, 2025",
      },
      {
        src: "/images/ethph-workshop-ihub-2025-07.webp",
        width: 1600,
        height: 901,
        alt: "Two people chatting in the iHub Innovation Hub room in Cebu",
        caption: "ETH PH blockchain workshop, iHub Cebu, July 28, 2025",
      },
    ],
    desktop: { x: 0.87, y: 0.74 },
    mobile: { x: 0.68, y: 0.9 },
  },
];

export const startEdges: [string, string][] = [
  ["repair", "networks"],
  ["networks", "thesis"],
  ["thesis", "web"],
  ["web", "contracts"],
  ["web", "community"],
];