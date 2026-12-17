import { useEffect, useState } from "react";

import snapshot from "@/data/github.json";
import type { Day } from "@/lib/contributions";
import { getContributions } from "@/lib/github.functions";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CELL = 11;
const STEP = CELL + 3;

// Shown until live data arrives, and kept if GitHub can't be reached.
const SNAPSHOT = snapshot as Day[];

export function Heatmap() {
  const [days, setDays] = useState(SNAPSHOT);

  useEffect(() => {
    let active = true;
    getContributions()
      .then((live) => active && setDays(live))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const total = days.reduce((sum, [, , count]) => sum + count, 0);
  // Rows are weekdays (Sunday on top), so offset the first week by its weekday.
  const offset = new Date(days[0]?.[0] ?? 0).getUTCDay();
  const columns = Math.ceil((days.length + offset) / 7);
  const labels: { x: number; text: string }[] = [];
  let lastMonth = -1;

  const cells = days.map(([date, level, count], i) => {
    const col = Math.floor((i + offset) / 7);
    const row = (i + offset) % 7;
    const month = Number(date.slice(5, 7)) - 1;
    const name = MONTHS[month] ?? "";
    if ((i === 0 || row === 0) && month !== lastMonth) {
      lastMonth = month;
      const prev = labels[labels.length - 1];
      // A short first month would overlap the next label, so drop it.
      if (prev && col * STEP - prev.x < 3 * STEP) labels.pop();
      if (col < columns - 2) labels.push({ x: col * STEP, text: name });
    }
    const title = `${count || "No"} contribution${count === 1 ? "" : "s"} on ${name} ${Number(date.slice(8, 10))}, ${date.slice(0, 4)}`;
    return (
      <rect
        key={date}
        x={col * STEP}
        y={16 + row * STEP}
        width={CELL}
        height={CELL}
        rx={3}
        className={`l${level}`}
      >
        <title>{title}</title>
      </rect>
    );
  });

  return (
    <>
      <div className="heat" role="img" aria-label="GitHub contribution heatmap for the last year">
        <svg viewBox={`0 0 ${columns * STEP} ${7 * STEP + 22}`}>
          {cells}
          {labels.map((l) => (
            <text key={`${l.text}-${l.x}`} x={l.x} y={10}>
              {l.text}
            </text>
          ))}
        </svg>
      </div>

      <div className="leg">
        <span>{total.toLocaleString("en-US")} contributions in the last year.</span>
        <span>
          Less <i className="l0" />
          <i className="l1" />
          <i className="l2" />
          <i className="l3" />
          <i className="l4" /> More
        </span>
      </div>
    </>
  );
}
