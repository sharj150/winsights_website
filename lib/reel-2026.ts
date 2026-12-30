import fs from "fs";
import path from "path";

// The winning stock and fund trades we closed or part-sold in 2026, in % (from the Desk Chief's table, 30 Dec 2026).
// Results only: what we still hold, our entries and our weights are for members.
const RESULTS: [name: string, result: number][] = [
  ["TER", 419],
  ["MU", 109],
  ["Gold fund", 106],
  ["TEM", 53],
  ["PLTR", 53],
  ["CRWV", 53],
  ["ANT", 44],
  ["GLW", 42],
  ["INTC", 39],
  ["NBIS", 38],
  ["SNDK", 37],
  ["NET", 31],
  ["COPG", 31],
  ["SNDK", 29],
  ["LLY", 28],
  ["TER", 25],
  ["AMD", 24],
  ["SPCX", 22],
  ["AVGO", 19],
  ["GFS", 15],
  ["CRWV", 13],
  ["CRWV short", 11],
  ["CRWV", 9],
  ["HOOD", 7],
];

const tiles = RESULTS.map(([name, r], i) => {
  const shade = Math.min(1, 0.16 + r / 85).toFixed(2);
  return `<li${Number(shade) > 0.66 ? ' class="solid"' : ""} style="--a:${shade};--i:${i}"><span>${name}</span><b>+${r}%</b></li>`;
}).join("");

export function render2026(): string {
  return fs
    .readFileSync(path.join(process.cwd(), "content", "reel-2026.html"), "utf8")
    .replace("__TILES__", tiles)
    .replace("__COUNT__", String(RESULTS.length));
}
