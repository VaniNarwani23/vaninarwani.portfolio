import days from "@/data/github.json";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CELL = 11;
const STEP = CELL + 3;

// Each entry: [date "YYYY-MM-DD", level 0-4, contributions]
const DAYS = days as [string, number, number][];

export function Heatmap() {
  let lastMonth = -1;
  const labels: { x: number; text: string }[] = [];

  const cells = DAYS.map(([date, level, count], i) => {
    const col = Math.floor(i / 7);
    const row = i % 7;
    const month = Number(date.slice(5, 7)) - 1;
    const name = MONTHS[month] ?? "";
    if (row === 0 && month !== lastMonth && col < 52) {
      lastMonth = month;
      labels.push({ x: col * STEP, text: name });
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
    <div className="heat" role="img" aria-label="GitHub contribution heatmap for the last year">
      <svg viewBox={`0 0 ${53 * STEP} ${7 * STEP + 22}`}>
        {cells}
        {labels.map((l) => (
          <text key={`${l.text}-${l.x}`} x={l.x} y={10}>
            {l.text}
          </text>
        ))}
      </svg>
    </div>
  );
}
