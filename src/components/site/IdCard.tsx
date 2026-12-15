import { useEffect, useRef, useState } from "react";

const AVATAR_URL = "/media/avatar-square.jpg";
const PHOTO_URL = "/media/photo.jpg";

const COUNTER = "https://abacus.jasoncameron.dev";
const COUNTER_KEY = "vani-narwani-portfolio/visitors-2";
// Bump both this and COUNTER_KEY together to restart the count from zero
const SEEN_KEY = "counted-2";

function ViewCount() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let seen = false;
    try {
      seen = !!localStorage.getItem(SEEN_KEY);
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
          localStorage.setItem(SEEN_KEY, "1");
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

const INTRO_TO_AVATAR_MS = 1200;
const INTRO_BACK_TO_PHOTO_MS = 3200;

export function IdCard() {
  // flipped = her real photo is showing; the card starts and rests on the photo
  const [flipped, setFlipped] = useState(true);
  const swingRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<number[]>([]);

  const stopIntro = () => {
    introRef.current.forEach((id) => window.clearTimeout(id));
    introRef.current = [];
  };

  // On every load: photo, a flip to the avatar, then back to the photo,
  // so visitors see that the card turns
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    introRef.current = [
      window.setTimeout(() => setFlipped(false), INTRO_TO_AVATAR_MS),
      window.setTimeout(() => setFlipped(true), INTRO_BACK_TO_PHOTO_MS),
    ];
    return stopIntro;
  }, []);

  const flip = () => {
    stopIntro();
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
          aria-label="Card with my photo on one side and my avatar on the other. Tap to flip it"
          onClick={flip}
        >
          <span className="flip-in">
            <span className="face front">
              <span className="ph">
                <img
                  alt="Cartoon avatar of Vani with glasses and a pink bow"
                  src={AVATAR_URL}
                  width={640}
                  height={640}
                  fetchPriority="low"
                />
              </span>
              <span className="info">
                <b className="nm">VANI NARWANI</b>
                <span className="rl">Full Stack Developer</span>
              </span>
            </span>
            <span className="face back">
              <span className="pw">
                <img
                  alt="Photo of Vani smiling"
                  src={PHOTO_URL}
                  width={400}
                  height={721}
                  fetchPriority="high"
                />
              </span>
            </span>
          </span>
        </button>
      </div>
      <ViewCount />
    </div>
  );
}
