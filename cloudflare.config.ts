import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "raulcarini-dev",
    compatibilityDate: "2026-11-08",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    observability: {
      enabled: true,
    },
    domains: ["raulcarini.dev", "www.raulcarini.dev"],
    env: {
      UPSTASH_REDIS_REST_URL: bindings.secret(),
      UPSTASH_REDIS_REST_TOKEN: bindings.secret(),
      PAGE_VIEWS_READ_RATE_LIMITER: bindings.rateLimit({
        namespace: "731001",
        simple: {
          limit: 2,
          period: 10,
        },
      }),
      PAGE_VIEWS_WRITE_RATE_LIMITER: bindings.rateLimit({
        namespace: "731002",
        simple: {
          limit: 5,
          period: 10,
        },
      }),
    },
  },
});
