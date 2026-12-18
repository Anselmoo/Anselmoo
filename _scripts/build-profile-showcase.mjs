// Each image is an independent HTML anchor, so GitHub's image renderer keeps
// the artwork self-contained while the whole card links to its destination.
import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { esc } from "../lib/render.mjs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const showcase = JSON.parse(read("content/profile-showcase.json"));
const snapshot = JSON.parse(read("content/profile-stars.json"));
const dir = new URL("assets/profile/cards/", root);
const prefix = "assets/profile/cards/";
const surface = "#171717";
const white = "#fafafa";
const secondary = "#bdbdbd";
const width = 1000;
const gutter = 38;
const headingFont = "Inter, Helvetica Neue, Arial, sans-serif";
const assets = new Map();
const usedIds = new Set();
const chunks = [];

const text = (x, y, value, size, { weight = 400, fill = white, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" style="font-family:${headingFont}">${esc(value)}</text>`;

const rule = (y) => `<path d="M38 ${y}H962" stroke="#444444" stroke-width="1"/>`;
const arrow = (y) => `<path d="M930 ${y+10}l22 -22m-15 0h15v15" fill="none" stroke="${secondary}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;

function image(id, alt, height, body) {
  if (!/^[a-z0-9-]+$/.test(id) || usedIds.has(id)) throw new Error(`Invalid or duplicate card id: ${id}`);
  usedIds.add(id);
  const path = `${id}.svg`;
  assets.set(path, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(alt)}">
  <rect width="${width}" height="${height}" fill="${surface}"/>
  ${body}
</svg>\n`);
  return { src: prefix + path, alt };
}

function anchor(url, src, alt) {
  if (!(url.startsWith("https://") || /^content\/[\w./-]+$/.test(url))) throw new Error(`Invalid destination: ${url}`);
  return `<a href="${esc(url)}"><img src="${esc(src)}" width="100%" alt="${esc(alt)}"></a>`;
}

function appendGroup(rows) {
  chunks.push(`<div>\n${rows.join("\n")}\n</div>`);
}

function card(item, heading) {
  const { id, title, url, lines = [], illustration, detail, altDetail, compact } = item;
  const alt = [heading, title, lines.join(" "), detail, altDetail]
    .filter(Boolean).map(value => value.replace(/\.$/, "")).join(". ") + ".";
  const body = [];
  let y = 0;
  if (heading) {
    body.push(text(gutter, 43, heading, 28, { weight: 600, fill: secondary }), rule(63));
    y = 74;
  }
  body.push(text(gutter, y + (compact ? 42 : 50), title, compact ? 30 : 39, { weight: compact ? 500 : 650 }));
  body.push(arrow(y + (compact ? 34 : 38)));
  y += compact ? 65 : 67;
  for (const line of lines) {
    body.push(text(gutter, y + 29, line, 28, { fill: secondary }));
    y += 36;
  }
  if (illustration) {
    const art = read(`assets/profile/${illustration}`);
    const start = art.match(/^<svg\b[^>]*viewBox="0 0 (\d+) (\d+)"[^>]*>/);
    if (!start || !art.trimEnd().endsWith("</svg>")) throw new Error(`Unexpected SVG structure: ${illustration}`);
    const aw = Number(start[1]);
    const ah = Number(start[2]);
    const inner = art.slice(start[0].length, art.lastIndexOf("</svg>"))
      // The child has its own document title, which the outer alt text replaces.
      .replace(/<title\b[^>]*>[\s\S]*?<\/title>/, "")
      .replace(/<desc\b[^>]*>[\s\S]*?<\/desc>/, "")
      .replace(/\btext \{ font-family:/g, "#illustration text { font-family:")
      .replace(/^\s*$/gm, "");
    if (detail) {
      body.push(text(gutter, y + 36, detail, 25, { fill: secondary }));
      y += 48;
    } else y += 14;
    const artHeight = Math.round(ah * width / aw);
    body.push(`<svg id="illustration" x="0" y="${y}" width="${width}" height="${artHeight}" viewBox="0 0 ${aw} ${ah}">${inner}</svg>`);
    y += artHeight;
  }
  y += compact ? 8 : 14;
  body.push(rule(y-1));
  const { src } = image(id, alt, y, body.join("\n  "));
  return anchor(url, src, alt);
}

const allRepos = "https://github.com/Anselmoo?tab=repositories";
appendGroup([anchor(allRepos, "assets/profile/spectrum.svg", "Browse all open-source projects")]);

const topUrl = allRepos + "&type=source&sort=stargazers";
const date = new Date(snapshot.asOf + "T00:00:00Z");
if (!/^\d{4}-\d{2}-\d{2}$/.test(snapshot.asOf) || Number.isNaN(date.valueOf())) throw new Error("Invalid stars snapshot date");
const updated = date.toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
const header = image("stars-heading", `Most starred public source repositories. Updated ${updated}. Browse current ranking.`, 80,
  text(gutter, 48, "Most starred repositories", 35, { weight: 650 }) +
  text(907, 48, updated, 24, { fill: secondary, anchor: "end" }) + arrow(39) + rule(79));

const stars = snapshot.repositories;
if (stars.length !== 6 || new Set(stars.map(repo => repo.name)).size !== stars.length) throw new Error("Expected six unique ranked projects");
const starRows = stars.map((repo, i) => {
  if (!/^[\w.-]+$/.test(repo.name) || !Number.isSafeInteger(repo.stars) || repo.stars < 0 || (i && repo.stars > stars[i-1].stars)) {
    throw new Error("Invalid ranked project");
  }
  const description = showcase.starLabels[repo.name] ?? repo.language ?? "Open source";
  const alt = `${repo.name}. ${description}. ${repo.stars} stars.`;
  const body = text(gutter, 43, repo.name, 35, { weight: 650 }) + text(gutter, 80, description, 27, { fill: secondary }) +
    text(917, 62, `★ ${repo.stars}`, 35, { weight: 500, anchor: "end" }) + arrow(52) + rule(96);
  const id = `star-${i+1}`;
  const { src } = image(id, alt, 97, body);
  return anchor(`https://github.com/Anselmoo/${repo.name}`, src, alt);
});
appendGroup([anchor(topUrl, header.src, header.alt), ...starRows]);

for (const section of showcase.sections) appendGroup(section.items.map((item, i) => card(item, i === 0 ? section.title : undefined)));
appendGroup(showcase.links.map(item => card(item)));

mkdirSync(dir, { recursive: true });
for (const [name, value] of assets) writeFileSync(new URL(name, dir), value);
for (const name of readdirSync(dir)) {
  // This directory is reserved for generated cards.
  if (name.endsWith(".svg") && !assets.has(name)) unlinkSync(new URL(name, dir));
}
writeFileSync(new URL("README.md", root), "<!-- Generated by npm run readme from content/profile-showcase.json and content/profile-stars.json. -->\n\n" + chunks.join("\n\n") + "\n");
console.log(`Generated ${assets.size} self-contained cards and linked the animated banner.`);
