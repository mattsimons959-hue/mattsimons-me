/**
 * Rasterizes the brand mark to static PNGs for iOS / Android home-screen icons.
 * Dynamic `ImageResponse` apple icons often fail on Safari; static files fix that.
 */
import { Resvg } from "@resvg/resvg-js";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

/** Primary stroke (hex); matches `--primary` in globals (oklch not universal in rasterizers). */
const STROKE = "#7048c4";
const BG = "#f5f6f8";

/**
 * @param {number} size — square canvas in px
 * @param {{ markFraction?: number }} [opts] — fraction of canvas used by the 24×24 mark (lower = more padding; use ~0.5 for maskable)
 */
function compositeSvg(size, { markFraction = 0.68 } = {}) {
  const innerPx = Math.round(size * markFraction);
  const pad = Math.max(0, Math.floor((size - innerPx) / 2));
  const scale = innerPx / 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${BG}"/>
  <g transform="translate(${pad} ${pad}) scale(${scale})" fill="none" stroke="${STROKE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M8 8h8v8"/>
    <path d="m8 16 8-8"/>
  </g>
</svg>`;
}

function renderPng(size, opts) {
  const svg = compositeSvg(size, opts);
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: size },
  });
  return resvg.render().asPng();
}

/** @type {{ size: number; path: string; markFraction?: number }[]} */
const outputs = [
  { size: 32, path: join(root, "public", "favicon-32x32.png"), markFraction: 0.72 },
  { size: 180, path: join(root, "public", "apple-touch-icon.png"), markFraction: 0.68 },
  { size: 192, path: join(root, "public", "icon-192.png"), markFraction: 0.68 },
  { size: 512, path: join(root, "public", "icon-512.png"), markFraction: 0.68 },
  {
    size: 512,
    path: join(root, "public", "icon-512-maskable.png"),
    markFraction: 0.5,
  },
];

mkdirSync(join(root, "public"), { recursive: true });

for (const { size, path, markFraction } of outputs) {
  writeFileSync(path, renderPng(size, { markFraction }));
  console.log("Wrote", path, `${size}x${size}`, markFraction != null ? `mark=${markFraction}` : "");
}
