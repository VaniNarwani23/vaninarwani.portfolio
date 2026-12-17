import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export function SiteNav({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const cur = root.getAttribute("data-theme");
    const dark = cur ? cur === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage unavailable: the choice lasts for this visit only
    }
  };

  return (
    <nav>
      <Link className="logo" to="/">
        Vani
      </Link>
      <Link className="l hide-sm" to="/" activeOptions={{ exact: true }}>
        Home
      </Link>
      <Link className="l hide-sm" to="/about">
        About
      </Link>
      <Link className="l" to="/projects">
        Projects
      </Link>
      <Link className="l" to="/experience">
        Experience
      </Link>
      <div className={open ? "more on" : "more"}>
        <button
          type="button"
          aria-haspopup="true"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          More{" "}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <div className="menu">
          <Link className="show-sm" to="/" activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link className="show-sm" to="/about">
            About
          </Link>
          <Link to="/resume">Resume</Link>
          <Link to="/" hash="contact">
            Contact
          </Link>
          <Link to="/" hash="stack">
            Tech stack
          </Link>
          <a
            href="#search"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              onSearch();
            }}
          >
            Search&hellip; (Ctrl K)
          </a>
        </div>
      </div>
      <button
        id="theme"
        type="button"
        aria-label="Switch between light and dark theme"
        onClick={toggleTheme}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
    </nav>
  );
}