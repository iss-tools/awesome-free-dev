import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const siteUrl = process.env.SITE_URL || "https://aibyte.me";
const rawBase = process.env.BASE_PATH || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
const cleanBasePath = base.replace(/\/+$/, "");

function toHtmlUrl(rawUrl) {
  const u = new URL(rawUrl);
  const pathNoSlash = u.pathname.replace(/\/+$/, "");
  if (pathNoSlash === cleanBasePath) {
    u.pathname = `${base}index.html`;
  } else if (!/\.[a-z0-9]+$/i.test(pathNoSlash)) {
    u.pathname = `${pathNoSlash}.html`;
  }
  return u.toString();
}

export default defineConfig({
  site: siteUrl,
  base,
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  i18n: {
    defaultLocale: "zh",
    locales: ["zh", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "zh",
        locales: {
          zh: "zh-CN",
          en: "en",
        },
      },
      serialize(item) {
        return {
          ...item,
          url: toHtmlUrl(item.url),
          links: item.links?.map((link) => ({
            ...link,
            url: toHtmlUrl(link.url),
          })),
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
