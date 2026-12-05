import type { APIRoute } from "astro";
import { env } from "~/lib/env.ts";

const PAGES = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/impressum/", changefreq: "yearly", priority: "0.3" },
  { loc: "/datenschutz/", changefreq: "yearly", priority: "0.3" },
];

export const GET: APIRoute = ({ site }) => {
  const base =
    env("PUBLIC_SITE_URL")?.replace(/\/$/, "") ??
    site?.toString().replace(/\/$/, "") ??
    "https://braum.org";

  const lastmod = new Date().toISOString().split("T")[0];

  const urls = PAGES.map(
    ({ loc, changefreq, priority }) => `
  <url>
    <loc>${base}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  ).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
};
