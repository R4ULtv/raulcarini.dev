// @ts-check

import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, sessionDrivers } from "astro/config";

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({
    imageService: "compile",
    prerenderEnvironment: "workerd",
  }),
  session: {
    // The site does not use Astro sessions. An in-memory driver prevents the
    // Cloudflare adapter from provisioning an unused SESSION KV namespace.
    driver: sessionDrivers.lruCache({
      max: 1,
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Even the tiny extended slice must stay a separate, demand-loaded file.
      assetsInlineLimit: (filePath) => (filePath.endsWith(".woff2") ? false : undefined),
    },
  },
  site: "https://www.raulcarini.dev",
  trailingSlash: "never",
  build: {
    // Emits `blog/post.html` instead of `blog/post/index.html`, keeping URLs
    // slash-less to match the previously indexed Next.js routes.
    format: "file",
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
    },
  },
});
