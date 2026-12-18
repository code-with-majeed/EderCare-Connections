// Writes dist/sitemap.xml from src/seo/pages.js. Runs after `vite build`.
import { writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";
import { pages, absoluteUrl } from "../src/seo/pages.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");

if (!existsSync(distDir)) {
  console.error("generate-sitemap: dist/ not found. Run `vite build` first.");
  process.exit(1);
}

const escapeXml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const entries = pages.filter((p) => p.inSitemap);

for (const p of entries) {
  if (!p.path.startsWith("/") || !p.path.endsWith("/")) {
    throw new Error(`generate-sitemap: path must start and end with "/": ${p.path}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.lastmod)) {
    throw new Error(`generate-sitemap: lastmod must be YYYY-MM-DD: ${p.path}`);
  }
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  entries
    .map(
      (p) =>
        `  <url>\n` +
        `    <loc>${escapeXml(absoluteUrl(p.path))}</loc>\n` +
        `    <lastmod>${p.lastmod}</lastmod>\n` +
        `  </url>\n`
    )
    .join("") +
  `</urlset>\n`;

writeFileSync(path.join(distDir, "sitemap.xml"), xml, "utf8");
console.log(`generate-sitemap: wrote dist/sitemap.xml (${entries.length} URLs)`);
