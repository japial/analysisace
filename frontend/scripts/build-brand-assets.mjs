// Builds the favicon and app icons from the analysisACE logo system.
//
//   node scripts/build-brand-assets.mjs
//
// Writes apps/web/src/app/icon.svg, apple-icon.png and favicon.ico, plus public/icon-512.png.
// The icon is the "ACE" of the wordmark in teal on a navy square (docs/DECISIONS.md, D14); the
// in-page logo lives in apps/web/src/components/brand/logo.tsx. Change both if the logo changes.
// The letters are drawn as paths, not text, so every browser shows the same shapes at 16 px.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const NAVY = "#0B1F3A";
const TEAL = "#2DD4BF";
const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.join(here, "../apps/web/src/app");
const pub = path.join(here, "../apps/web/public");
mkdirSync(pub, { recursive: true });

// Block letters on a 64 grid: each 14 wide and 24 tall with 5-unit strokes, centred.
const A = "M8 44V24Q8 20 12 20H18Q22 20 22 24V44H17V36H13V44ZM13 25V31H17V25Z";
const C = "M29 20H39V25H30V39H39V44H29Q25 44 25 40V24Q25 20 29 20Z";
const E = "M42 20H56V25H47V29.5H54V34.5H47V39H56V44H42Z";
const ACE = `<path d="${A}${C}${E}" fill="${TEAL}" fill-rule="evenodd"/>`;

/** "ACE" centred on a navy square. `radius` rounds the square; `scale` sizes the letters. */
function icon({ radius, scale }) {
  const offset = (64 - 64 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="${radius}" fill="${NAVY}"/>
<g transform="translate(${offset} ${offset}) scale(${scale})">${ACE}</g>
</svg>`;
}

// Tab icons use nearly the whole square so the letters stay readable at 16 px.
const svgIcon = icon({ radius: 14, scale: 1.15 });
// iOS rounds the corners itself, so the square is full-bleed.
const appleSvg = icon({ radius: 0, scale: 1 });

writeFileSync(path.join(app, "icon.svg"), `${svgIcon}\n`);

const browser = await chromium.launch();
const page = await browser.newPage();

async function png(svg, size) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
  );
  return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}

writeFileSync(path.join(app, "apple-icon.png"), await png(appleSvg, 180));
writeFileSync(path.join(pub, "icon-512.png"), await png(icon({ radius: 14, scale: 1 }), 512));

// favicon.ico holding 16, 32 and 48 px PNG images.
const sizes = [16, 32, 48];
const images = [];
for (const size of sizes) images.push(await png(svgIcon, size));
await browser.close();

const header = Buffer.alloc(6);
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(sizes.length, 4);
const entries = Buffer.alloc(16 * sizes.length);
let offset = header.length + entries.length;
sizes.forEach((size, i) => {
  const at = i * 16;
  entries.writeUInt8(size, at);
  entries.writeUInt8(size, at + 1);
  entries.writeUInt16LE(1, at + 4); // colour planes
  entries.writeUInt16LE(32, at + 6); // bits per pixel
  entries.writeUInt32LE(images[i].length, at + 8);
  entries.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
writeFileSync(path.join(app, "favicon.ico"), Buffer.concat([header, entries, ...images]));
console.log("Brand assets written.");
