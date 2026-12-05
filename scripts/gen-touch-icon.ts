#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FONT_DIR = resolve(ROOT, "assets/fonts-og");

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="#051E16"/>
  <text x="32" y="44" font-family="JetBrains Mono" font-weight="700" font-size="36" fill="#F2EFE4" text-anchor="middle">B</text>
  <circle cx="50" cy="14" r="5" fill="#00C896"/>
</svg>`;

const resvg = new Resvg(SVG, {
  fitTo: { mode: "width", value: 180 },
  font: {
    fontFiles: [resolve(FONT_DIR, "JetBrainsMono-Variable.ttf")],
    loadSystemFonts: false,
    defaultFontFamily: "JetBrains Mono",
  },
});

const png = resvg.render().asPng();
const out = resolve(ROOT, "public/apple-touch-icon.png");
await writeFile(out, png);
console.log(`✓ apple-touch-icon.png  (${(png.byteLength / 1024).toFixed(1)} KB)`);
