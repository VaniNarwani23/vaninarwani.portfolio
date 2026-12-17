import { createServerFn } from "@tanstack/react-start";

import { parseContributions, type Day } from "./contributions";

const URL = "https://github.com/users/VaniNarwani23/contributions";
const TTL = 60 * 60 * 1000;
let cache: { at: number; days: Day[] } | undefined;

// Runs on the server: GitHub's page can't be fetched from the browser (CORS).
export const getContributions = createServerFn({ method: "GET" }).handler(async () => {
  if (cache && Date.now() - cache.at < TTL) return cache.days;
  const res = await fetch(URL);
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  const days = parseContributions(await res.text());
  if (!days.length) throw new Error("No contribution data found");
  cache = { at: Date.now(), days };
  return days;
});
