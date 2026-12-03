import type { APIRoute } from "astro";
import { getBasePath } from "../lib/i18n";

export const GET: APIRoute = ({ site }) => {
  const base = getBasePath();
  const origin = site ? site.toString().replace(/\/$/, "") : "https://aibyte.me";
  const sitemapUrl = `${origin}${base}sitemap-index.xml`;

  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
