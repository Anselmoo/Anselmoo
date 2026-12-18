// Optional refresh: node _scripts/update-stars.mjs (Node 18+).
// Only this command uses the network. A failed request leaves the last snapshot and cards intact.
import { writeFileSync } from "node:fs";

const file = new URL("../content/profile-stars.json", import.meta.url);

const repos = [];
for (let page = 1; ; page++) {
  const response = await fetch(
    `https://api.github.com/users/Anselmoo/repos?type=owner&per_page=100&page=${page}`,
    { signal: AbortSignal.timeout(15000) }
  );
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  const batch = await response.json();
  if (!Array.isArray(batch)) throw new Error("Invalid repository response");
  repos.push(...batch.filter(repo => repo.fork === false && repo.private === false));
  if (batch.length < 100) break;
}
if (repos.length < 6 || repos.some(r => !Number.isSafeInteger(r.stargazers_count) || r.stargazers_count < 0
  || !/^[\w.-]+$/.test(r.name) || r.owner.login !== "Anselmoo")
  || new Set(repos.map(r => r.name)).size !== repos.length) {
  throw new Error("Incomplete or inconsistent repository list");
}
repos.sort((a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name, "en"));
const repositories = repos.slice(0, 6).map(({ name, stargazers_count, language }) => ({
  name, stars: stargazers_count, language,
}));
const asOf = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());
writeFileSync(file, JSON.stringify({ asOf, repositories }, null, 2) + "\n");
await import("./build-spectrum.mjs");
await import("./build-profile-showcase.mjs");
