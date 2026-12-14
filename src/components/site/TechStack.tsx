import { useState } from "react";

type Group = "fe" | "be" | "ai" | "tl";

const FILTERS: { id: "all" | Group; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fe", label: "Frontend" },
  { id: "be", label: "Backend" },
  { id: "ai", label: "AI" },
  { id: "tl", label: "Tools" },
];

const STACK: [string, Group][] = [
  ["JavaScript", "fe"],
  ["TypeScript", "fe"],
  ["React.js", "fe"],
  ["Next.js", "fe"],
  ["Tailwind CSS", "fe"],
  ["HTML5 / CSS3", "fe"],
  ["Node.js", "be"],
  ["Express.js", "be"],
  ["Flask", "be"],
  ["Python", "be"],
  ["Java", "be"],
  ["REST APIs", "be"],
  ["tRPC", "be"],
  ["JWT", "be"],
  ["OAuth 2.0", "be"],
  ["PostgreSQL", "be"],
  ["MongoDB", "be"],
  ["MySQL", "be"],
  ["Supabase", "be"],
  ["Prisma", "be"],
  ["Gemini", "ai"],
  ["Google ADK", "ai"],
  ["LLM integration", "ai"],
  ["Prompt engineering", "ai"],
  ["Multi-agent systems", "ai"],
  ["Git & GitHub", "tl"],
  ["Postman", "tl"],
  ["Docker", "tl"],
  ["Vercel", "tl"],
  ["AWS", "tl"],
];

export function TechStack() {
  const [filter, setFilter] = useState<"all" | Group>("all");

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter tech stack">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="chips">
        {STACK.map(([name, group]) => (
          <span key={name} className={filter === "all" || filter === group ? "t" : "t off"}>
            {name}
          </span>
        ))}
      </div>
    </>
  );
}
