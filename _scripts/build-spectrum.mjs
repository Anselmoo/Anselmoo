// Profile illustration. Repeat one fit in perspective, not a time series.
// The input is SpectraFit 1.5.2, examples/example_3 (see content/figures.json).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const { figures } = JSON.parse(read("content/figures.json"));
const source = figures.find(f => f.id === "spectrafit-deconvolution");
const [header, ...lines] = read(source.data).trim().split(/\r?\n/);
const columns = header.split(",");
const points = lines.map(line => {
  const values = line.split(",").map(Number);
  return ["energy", "fit", "intensity", "residual"].map(key => values[columns.indexOf(key)]);
});
if (points.length < 2 || points.some((row, i) =>
  !row.every(Number.isFinite) || (i && row[0] <= points[i - 1][0])
)) throw new Error("Expected finite fit values in increasing energy order");

// Isolate the main peak. The approach and exit strokes are decorative.
const band = points.filter(([x]) => x <= 1);
if (band.length < 2) throw new Error("Too few points in the peak window");
const start = band[0][0];
const span = band.at(-1)[0] - start;
const peak = Math.max(...band.map(([, y]) => y));
if (!(peak > 0 && span > 0)) throw new Error("Expected a positive peak in the crop");
const round = v => Math.round(v * 10) / 10;
const curve = band.map(([x, y]) => [round(464 * (x - start) / span), round(-146 * y / peak)]);
const trace = curve.slice(1).map(([x, y], i) =>
  `${round(x - curve[i][0])},${round(y - curve[i][1])}`
).join(" ");
const left = curve[0][1];
const right = curve.at(-1)[1];

// Draw the connections behind the ridges so each layer masks the one behind it.
const ridges = [], pixels = [];
for (let i = 0; i < 25; i++) {
  const x = 376 - i * 5;
  const y = 174 + i * 4;
  const grey = 112 + i * 5;
  const ink = `rgb(${grey},${grey},${grey})`;
  const delay = `style="animation-delay:${i * 85}ms"`;
  const track = 37 + 46 * Math.floor(i / 5);
  const row = 24 + 9.5 * i;
  const approach = `M112 ${track} C207 ${track} ${x-92} ${y+left} ${x} ${y+left}`;
  const exit = `C${x+548} ${y+right} 923 ${row} 1011 ${row}`;
  ridges.push(`    <path d="${approach} l${trace} ${exit} V300 H112 Z" stroke="${ink}" style="--ink:${ink};animation-delay:${i * 85}ms"/>`);
  pixels.push(`    <path d="M1008 ${row}h192" ${delay}/>`);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="288" viewBox="0 0 1200 288" role="img" aria-labelledby="title desc">
  <title id="title">Branches, a spectral peak and a grid of dots</title>
  <desc id="desc">Five branches fan into layers of the main fitted peak from SpectraFit example 3. The curves dissolve into a dot matrix.</desc>
  <style>
    @media (prefers-reduced-motion: no-preference) {
      #branches { animation: flow 8s linear infinite; }
      @keyframes flow { to { stroke-dashoffset: -620; } }
      #ridges path { animation: sweep 8s ease-in-out infinite; }
      @keyframes sweep {
        0%, 18%, 52%, 100% { stroke-width: 1.65; stroke: var(--ink); }
        35% { stroke: #fff; stroke-width: 3; }
      }
      #pixels path { animation: emit 8s ease-in-out infinite; }
      @keyframes emit { 0%, 43%, 77%, 100% { opacity: .55; } 58% { opacity: 1; stroke-width: 5; } }
    }
  </style>
  <defs>
    <linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="1008" x2="1200">
      <stop stop-color="#eee"/>
      <stop offset="1" stop-color="#414141"/>
    </linearGradient>
    <clipPath id="crop"><rect x="115" width="893" height="288"/></clipPath>
    <path id="tree" d="M-5 129H115 M-5 129H8C65 129 41 37 98 37H115 M-5 129H44C82 129 64 83 105 83H115 M-5 129H8C65 129 41 221 98 221H115 M-5 129H44C82 129 64 175 105 175H115"/>
  </defs>
  <rect width="1200" height="288" fill="#171717"/>
  <g fill="none" stroke-width="1.25">
    <g id="ridges" fill="#171717" stroke-width="1.65" stroke-linejoin="round" clip-path="url(#crop)">
${ridges.join("\n")}
    </g>
    <use xlink:href="#tree" stroke="#aaa" stroke-width="2"/>
    <use id="branches" xlink:href="#tree" stroke="#fff" stroke-width="3.5" stroke-dasharray="24 286"/>
  </g>
  <g fill="#171717" stroke="#eee" stroke-width="2.5">
    <circle cx="115" cy="37" r="6"/><circle cx="115" cy="83" r="6"/>
    <circle cx="115" cy="129" r="6"/><circle cx="115" cy="175" r="6"/><circle cx="115" cy="221" r="6"/>
  </g>
  <g id="pixels" fill="none" stroke="url(#fade)" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 11.9">
${pixels.join("\n")}
  </g>
</svg>
`;
const dir = new URL("assets/profile/", root);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL("spectrum.svg", dir), svg);

// The second figure shows the full example. Both rows share the energy axis.
// The file defines residual as fit minus intensity and supplies the values.
const xMin = points[0][0];
const xRange = points.at(-1)[0] - xMin;
const yMin = Math.min(0, ...points.flatMap(([, y, obs]) => [y, obs]));
const yMax = Math.max(...points.flatMap(([, y, obs]) => [y, obs]));
const limit = Math.max(...points.map(row => Math.abs(row[3]))) || 1;
const X = x => round(207 + 760 * (x - xMin) / xRange);
const Y = y => round(126 - 107 * (y - yMin) / (yMax - yMin));
const R = r => round(180 - 29 * r / limit);
const fit = points.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");
const residual = points.map(([x, , , r]) => `${X(x)},${R(r)}`).join(" ");
const observations = points.map(([x, , y]) => `M${X(x)},${Y(y)}h.01`).join(" ");
const plot = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="228" viewBox="0 0 1000 228" role="img" aria-labelledby="title desc">
  <title id="title">SpectraFit example 3</title>
  <desc id="desc">Dots show the input data. The upper line is the four-component fit. The lower line shows fit minus data on a separate vertical scale.</desc>
  <style>
    svg { color: #232323; }
    rect { fill: #fafafa; }
    @media (prefers-color-scheme: dark) {
      svg { color: #fafafa; }
      rect { fill: #232323; }
    }
    @media (prefers-reduced-motion: no-preference) {
      .trace { stroke-dasharray: 1000; animation: draw 12s ease-in-out infinite; }
      @keyframes draw {
        0% { stroke-dashoffset: 1000; }
        38%, 90% { stroke-dashoffset: 0; opacity: 1; }
        99%, 100% { opacity: 0; }
      }
    }
  </style>
  <rect width="1000" height="228"/>
  <g font-family="Inter, Helvetica Neue, Arial, sans-serif" font-size="29" fill="currentColor">
    <text x="34" y="65">Data</text>
    <text x="34" y="104">Fit</text>
    <text x="34" y="190">Residual</text>
  </g>
  <g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M207 180H967" stroke-dasharray="4 7" opacity=".5" stroke-width="2"/>
    <path d="M134 56h.01 M146 56h.01 M158 56h.01 ${observations}" opacity=".6" stroke-width="5"/>
    <path d="M134 95h28" stroke-width="3"/>
    <polyline pathLength="1000" class="trace" stroke-width="3" points="${fit}"/>
    <polyline pathLength="1000" class="trace" stroke-width="2.4" points="${residual}"/>
  </g>
</svg>
`;
writeFileSync(new URL("fit.svg", dir), plot);
