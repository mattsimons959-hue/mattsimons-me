/**
 * Rasterizes the brand mark to static PNGs for iOS / Android home-screen icons.
 * Dynamic `ImageResponse` apple icons often fail on Safari; static files fix that.
 */
import { Resvg } from "@resvg/resvg-js";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

/** Primary stroke; matches theme (oklch primary may not rasterize in all engines). */
const STROKE = "#7048c4";
const BG = "#f5f6f8";

function compositeSvg(size) {
  const pad = Math.round((size - (24 / 24) * (size * 0.72)) / 2);
  const scale = (size - 2 * pad) / 24;
  const tx = pad;
  const ty = pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${BG}"/>
  <g transform="translate(${tx} ${ty}) scale(${scale})" fill="none" stroke="${STROKE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M8 8h8v8"/>
    <path d="m8 16 8-8"/>
  </g>
</svg>`;
}

function renderPng(size) {
  const svg = compositeSvg(size);
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: size },
  });
  return resvg.render().asPng();
}

const outputs = [
  { size: 180, path: join(root, "public", "apple-touch-icon.png") },
  { size: 192, path: join(root, "public", "icon-192.png") },
  { size: 512, path: join(root, "public", "icon-512.png") },
];

mkdirSync(join(root, "public"), { recursive: true });

for (const { size, path } of outputs) {
  writeFileSync(path, renderPng(size));
  console.log("Wrote", path, `${size}x${size}`);
}
