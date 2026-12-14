import { useEffect, useRef, useState } from "react";

import avatar from "@/assets/avatar.jpg.asset.json";
import photo from "@/assets/photo.jpg.asset.json";

const COUNTER = "https://abacus.jasoncameron.dev";
const COUNTER_KEY = "vani-narwani-portfolio/visitors";

function ViewCount() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let seen = false;
    try {
      seen = !!localStorage.getItem("counted");
    } catch {
      // storage unavailable: count this visit
    }
    fetch(`${COUNTER}/${seen ? "get" : "hit"}/${COUNTER_KEY}`, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("counter unavailable");
        return r.json() as Promise<{ value: number }>;
      })
      .then((d) => {
        if (cancelled) return;
        setCount(String(Number(d.value)));
        try {
          localStorage.setItem("counted", "1");
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // the counter is a nicety; the page works without it
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="views on" title="Visitor count" aria-label="Page views">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span data-testid="view-count">{count ?? "—"}</span>
    </div>
  );
}

export function IdCard() {
  const [flipped, setFlipped] = useState(false);
  const swingRef = useRef<HTMLDivElement>(null);

  const flip = () => {
    setFlipped((v) => !v);
    const el = swingRef.current;
    if (el) {
      // restart the swing each time the card is tapped
      el.classList.remove("sw");
      void el.offsetWidth;
      el.classList.add("sw");
    }
  };

  return (
    <div className="avcol">
      <div className="swing sw" ref={swingRef}>
        <button
          className="flip"
          type="button"
          aria-pressed={flipped}
          aria-label="ID card with my avatar on the front and my photo on the back. Tap to flip it"
          onClick={flip}
        >
          <span className="flip-in">
            <span className="face front">
              <i className="slot" />
              <span className="ttl">
                Full Stack
                <br />
                Developer
              </span>
              <span className="ph">
                <img
                  alt="Cartoon avatar of Vani with glasses and a pink bow"
                  src={avatar.url}
                  width={391}
                  height={391}
                />
              </span>
              <span className="info">
                <b className="nm">VANI NARWANI</b>
                <span className="lc">Bhopal, IND</span>
              </span>
              <i className="bar" />
            </span>
            <span className="face back">
              <i className="slot" />
              <span className="pw">
                <img
                  alt="Photo of Vani smiling"
                  src={photo.url}
                  width={400}
                  height={721}
                  fetchPriority="low"
                />
              </span>
            </span>
          </span>
        </button>
      </div>
      <p className="tip">Tap the card to flip it</p>
      <ViewCount />
    </div>
  );
}
