// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Explicit finite list: 13 public pages, no unbounded crawl or URL expansion.
    pages: [
      "/",
      "/pricing",
      "/case-studies",
      "/weekly-deals",
      "/about",
      "/contact",
      "/services/niche-edits",
      "/services/elite-guest-posts",
      "/services/home-page-links",
      "/services/casino-links",
      "/services/geo-prompt-ranking",
      "/services/aeo-audit",
      "/services/chatgpt-rank-building",
    ].map((path) => ({ path, prerender: { enabled: true, crawlLinks: false } })),
    prerender: {
      enabled: true,
      concurrency: 2,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
      failOnError: true,
    },
    // Enable an absolute sitemap once the published URL is known.
    sitemap: { enabled: false },
  },
});
