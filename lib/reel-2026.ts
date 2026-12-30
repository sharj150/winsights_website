import fs from "fs";
import path from "path";

// Stock and fund positions we closed or part-sold in 2026, in % (from the Desk Chief's table, 30 Dec 2026).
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
  ["TER", 0],
  ["MRVL", -3],
  ["RIOT short", -5],
  ["AAOI", -5],
  ["PATH", -5],
  ["TER", -10],
  ["NVDA", -12],
  ["KWEB", -21],
  ["GLW", -22],
  ["URA", -30],
  ["OKLO", -60],
];

const up = RESULTS.filter(([, r]) => r > 0).length;
const down = RESULTS.filter(([, r]) => r < 0).length;
const flat = RESULTS.length - up - down;

const tiles = RESULTS.map(([name, r], i) => {
  const kind = r > 0 ? "up" : r < 0 ? "down" : "flat";
  const shade = Math.min(1, 0.16 + Math.abs(r) / 85).toFixed(2);
  const text = r > 0 ? `+${r}%` : r < 0 ? `\u2212${-r}%` : "0%";
  return `<li class="${kind}${i === 0 ? " big" : ""}${kind === "up" && Number(shade) > 0.66 ? " solid" : ""}" style="--a:${shade};--i:${i}"><span>${name}</span><b>${text}</b></li>`;
}).join("");

export function render2026(): string {
  return fs
    .readFileSync(path.join(process.cwd(), "content", "reel-2026.html"), "utf8")
    .replace("__TILES__", tiles)
    .replace("__COUNT__", `${RESULTS.length} stock and fund positions, closed or part-sold in 2026`)
    .replace("__SPLIT__", `${up} up, ${down} down, ${flat} flat`);
}
