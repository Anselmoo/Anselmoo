// Optional refresh: node _scripts/update-stars.mjs (Node 18+).
// Only this command uses the network. A failed request leaves the README intact.
import { readFileSync, writeFileSync } from "node:fs";
import { esc } from "../lib/render.mjs";

const file = new URL("../README.md", import.meta.url);
const original = readFileSync(file, "utf8");
const block = /<!-- stars:start -->[\s\S]*?<!-- stars:end -->/g;
const matches = original.match(block);
if (matches?.length !== 1) throw new Error("Expected one stars section");
// Optional editorial labels for the HTML table. New entries use their GitHub language.
const labels = new Map([
  ["SpectraFit", "Spectral fitting in Python"],
  ["TanabeSugano", "Ligand field diagrams"],
  ["mcp-server-analyzer", "Python analysis with Ruff, ty and Vulture"],
  ["bashplot", "Terminal plots"],
  ["mcp-ai-agent-guidelines", "Planning and code review"],
  ["RBF_NetworkFitting", "Radial basis function networks"],
]);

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
if (repos.length < 6 || repos.some(r => !Number.isSafeInteger(r.stargazers_count)
  || !/^[\w.-]+$/.test(r.name) || r.owner.login !== "Anselmoo")
  || new Set(repos.map(r => r.name)).size !== repos.length) {
  throw new Error("Incomplete or inconsistent repository list");
}
repos.sort((a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name, "en"));
const rows = repos.slice(0, 6).map(({ name, stargazers_count, language }) => {
  const label = labels.get(name) ?? language ?? "Open source";
  const url = `https://github.com/Anselmoo/${name}`;
  return `    <tr>
      <td><a href="${url}">${name}</a></td>
      <td>${esc(label)}</td>
      <td align="right"><a href="${url}/stargazers">${stargazers_count}</a></td>
    </tr>`;
});
const date = new Date().toLocaleDateString("en-GB", {
  timeZone: "Europe/Zurich", day: "numeric", month: "short", year: "numeric"
});
const table = `<!-- stars:start -->
<table>
  <thead>
    <tr><th>Project</th><th>Focus</th><th align="right">Stars</th></tr>
  </thead>
  <tbody>
${rows.join("\n")}
  </tbody>
</table>

<p><sub>Public repositories · ${date} · <a href="https://github.com/Anselmoo?tab=repositories&amp;type=source&amp;sort=stargazers">See current stars</a></sub></p>
<!-- stars:end -->`;
writeFileSync(file, original.replace(block, () => table));
