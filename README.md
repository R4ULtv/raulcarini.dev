![Raul Carini](https://www.raulcarini.dev/api/og/home.webp)

Personal portfolio and blog, built with [Astro](https://astro.build) and deployed to Cloudflare Workers. Content lives in Markdown/MDX, most pages are prerendered to static HTML, and server-side code is limited to the page-view API.

## ✨ Features

- **📝 MDX Blog** — posts in a type-safe content collection, with custom components (tweet embeds, YouTube embeds)
- **🎨 Syntax Highlighting** — Shiki with dual `vitesse-light` / `vitesse-dark` themes
- **💻 GitHub Integration** — contribution heatmap and repository list, fetched client-side and cached in `localStorage`
- **🌗 Dark Mode** — theme switching with system preference detection, applied before first paint
- **🔤 Local Fonts** — self-hosted Geist derivatives, manually subset and verified with exact pixel comparisons
- **🔍 SEO** — automatic sitemap, RSS feed, canonical URLs, and per-page metadata
- **📅 Annual Recaps** — year-by-year development metrics, highlights, and reflections
- **📊 Page View API** — Cloudflare Worker endpoints backed by Upstash Redis
- **☁️ Cloudflare Deployment** — static-first output with API routes, rate limiting, and observability on Cloudflare Workers

## 🧰 Stack

| | |
|---|---|
| Framework | Astro 7 |
| Runtime / Hosting | Cloudflare Workers via `@astrojs/cloudflare` v15 beta and `cf` v1 release candidate |
| Styling | Tailwind CSS v4 (CSS-first, via `@tailwindcss/vite`) |
| Content | `@astrojs/mdx` + content collections |
| Language | TypeScript |
| Lint / Format | oxlint + oxfmt |
| Package manager | pnpm |

## 🚀 Getting Started

### Prerequisites

- Node.js 22.23+, 24.22+, or 26.12+ (supported by `cf`)
- pnpm

### Installation

```bash
git clone https://github.com/R4ULtv/raulcarini.dev.git
cd raulcarini.dev
pnpm install
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321).

Copy `.env.example` to `.dev.vars` and add the Upstash REST credentials used by the page-view API. The GitHub data is fetched from public APIs in the browser.

## 📝 Writing Blog Posts

Create a `.md` or `.mdx` file in `src/content/blog/`. The filename becomes the slug, so `src/content/blog/my-post.mdx` is served at `/blog/my-post`.

```mdx
---
title: My First Blog Post
shortDescription: A one-line summary used in listings.
description: A longer summary used for SEO and social previews.
category: articles
keywords: ["astro", "typescript"]
pubDate: 2026-01-15
---

This is my blog post content with **markdown** support.

```

### Frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | ✅ | |
| `shortDescription` | ✅ | Short summary for listings |
| `description` | ✅ | Long summary for metadata |
| `category` | ✅ | One of `projects`, `articles`, `updates`, `personal` |
| `keywords` | ✅ | Array of strings |
| `pubDate` | ✅ | Sorted newest first |
| `updatedDate` | | |
| `heroImage` | | Resolved and optimized by Astro |
| `heroImageAlt` | | Alt text for the hero image |

The schema is enforced at build time in `src/content.config.ts` — an invalid `category` or a missing field fails the build rather than shipping broken output.

## 📁 Project Structure

```
src/
├── assets/fonts/     # Geist + Geist Mono
├── components/       # Layout and UI components
│   └── content/      # Components usable inside MDX
├── content/blog/     # Blog posts (.md / .mdx)
├── data/             # Annual recap data
├── layouts/          # BlogPost layout
├── lib/              # GitHub, page-view, and post helpers
├── pages/            # Home, blog, recap, RSS, and API routes
└── styles/           # global.css (Tailwind theme tokens)
```

## 🔧 Available Scripts

```bash
pnpm dev        # Start Astro through cf in the Workers runtime
pnpm build      # Build to .cloudflare/output/v1/
pnpm preview    # Preview a completed build in the Workers runtime
pnpm deploy     # Build and deploy with cf
pnpm cf-typegen # Regenerate Cloudflare binding types
pnpm check      # Regenerate binding/runtime types and run astro check
pnpm lint       # Run oxlint
pnpm fmt        # Run oxfmt
```

> `pnpm check` generates Cloudflare types in `.cloudflare/types/` before running Astro's checker. Development and production builds also generate these types automatically.

### Font maintenance

Font processing is manual and is never part of `pnpm build`:

```bash
pnpm build
uv run scripts/fonts/optimize.py --rendered-root .cloudflare/output/v1/workers/default/assets
pnpm build
```

Rerun after content (including fetched tweets), component/CSS typography, OpenType settings, or source font changes. Review the generated binaries/CSS/manifest and repeat the pixel checks before committing them. Keep `src/assets/fonts/Geist/` as the immutable source. [Font measurements, pixel evidence, rejected split candidates, and full rerun instructions](docs/fonts/README.md).

## 🚢 Cloudflare Deployment

The site uses the Astro Cloudflare adapter. Content pages are prerendered during the build, while `/api/views` and `/api/views/:path` run on Cloudflare Workers.

[`cloudflare.config.ts`](cloudflare.config.ts) configures:

- the `raulcarini.dev` and `www.raulcarini.dev` custom domains
- separate read and write rate-limit bindings for the page-view API
- Worker observability
- the `nodejs_compat` compatibility flag
- the required Upstash secret bindings

For local development, copy `.env.example` to `.dev.vars` and provide the Upstash REST credentials. The adapter prerenders static pages in Cloudflare's `workerd` runtime, and the page-view API runs in the same runtime. After building, `pnpm preview` runs the completed Worker bundle locally in `workerd`.

The `cf` v1 release candidate runs Astro's build and validates the Worker bundle and prerendered assets in `.cloudflare/output/v1/`. The original `wrangler.jsonc` is retained for rollback until the first successful production deployment with `cf`. The current build and deploy commands use `cloudflare.config.ts`.

Authenticate with Cloudflare:

```bash
pnpm exec cf auth login
```

Run the dry run through `pnpm exec cf` so Cloudflare receives the `--dry-run` flag. Existing production secrets stay attached to the same Worker:

```bash
pnpm exec cf deploy --dry-run
pnpm deploy
```

For a new Worker, or when rotating credentials, provide an ignored environment file containing `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`:

```bash
pnpm exec cf deploy --secrets-file .dev.vars
```

Run `pnpm check` after changing bindings. Use `pnpm cf-typegen` to regenerate types independently. The pnpm override for `@emnapi/runtime` keeps Astro's checker on the stable runtime compatible with its emnapi core.

## 📄 License

Open source under the [MIT License](LICENSE).

Font sources and derivatives use the [SIL Open Font License](src/assets/fonts/Geist/OFL.txt).

## 🤝 Contributing

This is a personal site, but feel free to fork it and adapt it for your own use. Bug reports and suggestions are welcome - open an issue.

---

Built with ❤️ by Raul Carini
