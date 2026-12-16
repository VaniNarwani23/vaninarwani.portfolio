import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const PAGES = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Resume", to: "/resume" },
] as const;

type Item =
  | { kind: "page"; label: string; to: (typeof PAGES)[number]["to"]; hash?: string }
  | { kind: "link"; label: string; href: string };

const ITEMS: Item[] = [
  ...PAGES.map((p) => ({ kind: "page" as const, ...p })),
  { kind: "page", label: "Contact", to: "/", hash: "contact" },
  { kind: "link", label: "Email", href: "mailto:vaninarwani@gmail.com" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      inputRef.current?.focus();
    }
  }, [open]);

  const q = query.toLowerCase();
  const results = ITEMS.filter((item) => item.label.toLowerCase().includes(q));

  return (
    <div
      id="pal"
      role="dialog"
      aria-label="Command menu"
      className={open ? "on" : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bx">
        <input
          ref={inputRef}
          value={query}
          placeholder="Search pages…"
          aria-label="Search pages"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") resultsRef.current?.querySelector("a")?.click();
          }}
        />
        <div ref={resultsRef}>
          {results.map((item, i) =>
            item.kind === "page" ? (
              <Link
                key={item.label}
                to={item.to}
                {...(item.hash ? { hash: item.hash } : {})}
                className={i === 0 ? "sel" : undefined}
                onClick={onClose}
              >
                {item.label}
                <small>Go to</small>
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className={i === 0 ? "sel" : undefined}
                onClick={onClose}
              >
                {item.label}
                <small>Open</small>
              </a>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
