interface RecapMetrics {
  activeDays: number;
  contributions: number;
  repositories: number;
  stars: number;
  blogPosts: number;
  blogViews: number | null;
  websites: number | null;
  projectViews: number | null;
}

export interface RecapYear {
  year: number;
  asOf?: string;
  thesis: string;
  reflection: string;
  topLanguage: string;
  metrics: RecapMetrics;
  comparison?: {
    asOf: string;
    metrics: Partial<RecapMetrics>;
  };
  searchRecord?: {
    clicks: number;
    date: string;
  };
  metricsNote?: string;
  projectHighlight?: {
    title: string;
    summary: string;
    href: string;
  };
  highlightSlugs: string[];
}

export const recapYears: RecapYear[] = [
  {
    year: 2023,
    thesis: "The groundwork year.",
    reflection:
      "Most of the work happened before the public writing archive. I spent the year opening repositories and building the first small group of sites that everything else grew from.",
    topLanguage: "JavaScript",
    metrics: {
      activeDays: 103,
      contributions: 483,
      repositories: 13,
      stars: 1,
      blogPosts: 0,
      blogViews: 0,
      websites: 3,
      projectViews: 23_953,
    },
    highlightSlugs: [],
  },
  {
    year: 2024,
    thesis: "Building turned into a publishing habit.",
    reflection:
      "I started documenting the work instead of only shipping it. The portfolio became a record of projects, Cloudflare experiments, and what I learned while building them.",
    topLanguage: "JavaScript",
    metrics: {
      activeDays: 217,
      contributions: 1_973,
      repositories: 8,
      stars: 6,
      blogPosts: 17,
      blogViews: 3_261,
      websites: 5,
      projectViews: 39_122,
    },
    highlightSlugs: [
      "shortly",
      "multi-region-r2-bucket-system",
      "raulcarini-dev",
      "tailwindcss-color-palettes",
      "2024-developer-wrapped",
    ],
  },
  {
    year: 2025,
    thesis: "Experiments became tools people could use.",
    reflection:
      "TypeScript became my main language, and the focus shifted from starting websites to refining useful tools. More projects stayed active and the work reached beyond my own portfolio.",
    topLanguage: "TypeScript",
    metrics: {
      activeDays: 224,
      contributions: 1_963,
      repositories: 13,
      stars: 40,
      blogPosts: 18,
      blogViews: 2_070,
      websites: 10,
      projectViews: 19_561,
    },
    highlightSlugs: [
      "texta-editor",
      "learn-the-web",
      "icon-picker",
      "ui-components",
      "lazypr",
      "polar-better-stripe-alternative",
    ],
  },
  {
    year: 2026,
    asOf: "2026-12-03",
    thesis: "Rail Radar found its audience.",
    reflection:
      "I launched Rail Radar in January and moved it to TanStack Start and Cloudflare as more people started using it to check their trains. I rebuilt this site with Astro, wrote gflick and Receive in Rust, and made svgw for editing SVGs in the browser.",
    topLanguage: "TypeScript",
    metrics: {
      activeDays: 266,
      contributions: 2_173,
      repositories: 8,
      stars: 15,
      blogPosts: 10,
      blogViews: null,
      websites: null,
      projectViews: null,
    },
    comparison: {
      asOf: "2025-12-03",
      metrics: {
        activeDays: 251,
        contributions: 1_797,
        repositories: 12,
        stars: 34,
        blogPosts: 18,
      },
    },
    searchRecord: {
      clicks: 11_000,
      date: "2026-11-29",
    },
    metricsNote:
      "The active-day count includes activity from another GitHub account. New repositories exclude forks, and stars are those still present on public repositories. TypeScript led by commits grouped by each repository’s primary language.",
    projectHighlight: {
      title: "Rail Radar’s October traffic report",
      summary:
        "184,209 station visits across 14 countries from July 24 to October 24, after excluding a confirmed bot incident.",
      href: "https://www.railradar24.com/report/2026-10-24",
    },
    highlightSlugs: [
      "rail-radar",
      "rewriting-my-website-in-astro",
      "rail-radar-six-months-later",
      "rewriting-rail-radar-with-tanstack-start",
      "gflick",
      "receive",
      "svgw",
    ],
  },
];
