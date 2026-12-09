export type Skill = {
  name: string; 
  level: number; 
  years: number;
  file: string;
  snippet: string;
};

export type SkillGroup = {
  group: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    group: "Frontend",
    skills: [
      {
        name: "Next.js",
        level: 4,
        years: 2,
        file: "app/page.tsx",
        snippet: `export default async function Page() {
  const res = await fetch("https://api.example.com/posts", {
    next: { revalidate: 3600 },
  });
  const posts: { id: number; title: string }[] = await res.json();

  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        name: "React",
        level: 4,
        years: 3,
        file: "Counter.tsx",
        snippet: `import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}`,
      },
      {
        name: "TypeScript",
        level: 4,
        years: 2,
        file: "result.ts",
        snippet: `type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function parseAge(input: string): Result<number> {
  const n = Number(input);
  return Number.isInteger(n) && n >= 0
    ? { ok: true, data: n }
    : { ok: false, error: "Invalid age" };
}`,
      },
      {
        name: "Tailwind CSS",
        level: 5,
        years: 3,
        file: "Card.tsx",
        snippet: `<div className="rounded-xl border border-white/10 bg-zinc-900 p-6 transition hover:border-violet-500">
  <h3 className="text-lg font-semibold">Title</h3>
  <p className="mt-2 text-sm text-zinc-400">Description</p>
</div>`,
      },
    ],
  },
  {
    group: "Backend",
    skills: [
      {
        name: "Node.js",
        level: 3,
        years: 2,
        file: "server.js",
        snippet: `import { createServer } from "node:http";

createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "ok" }));
}).listen(3000);`,
      },
      {
        name: "Supabase",
        level: 4,
        years: 2,
        file: "queries.ts",
        snippet: `import { createClient } from "@supabase/supabase-js";

const supabase = createClient(url, anonKey);

const { data, error } = await supabase
  .from("posts")
  .select("id, title, created_at")
  .order("created_at", { ascending: false })
  .limit(10);`,
      },
      {
        name: "Python",
        level: 3,
        years: 2,
        file: "main.py",
        snippet: `from collections import Counter

words = "to be or not to be".split()
counts = Counter(words)
print(counts.most_common(2))  # [('to', 2), ('be', 2)]`,
      },
    ],
  },
  {
    group: "Web3",
    skills: [
      {
        name: "Solidity",
        level: 3,
        years: 1,
        file: "Vault.sol",
        snippet: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Vault {
    mapping(address => uint256) public balances;

    function deposit() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");
    }
}`,
      },
    ],
  },
  {
    group: "Tools",
    skills: [
      {
        name: "Git",
        level: 4,
        years: 3,
        file: "workflow.sh",
        snippet: `git checkout -b feat/sandbox
git add .
git commit -m "feat: add node connections"
git push -u origin feat/sandbox`,
      },
      {
        name: "Vercel",
        level: 4,
        years: 2,
        file: "deploy.sh",
        snippet: `npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment`,
      },
    ],
  },
];

export const averageLevel = (g: SkillGroup) =>
  g.skills.reduce((sum, s) => sum + s.level, 0) / g.skills.length;