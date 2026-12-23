import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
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
  ])("matches the public page %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    const expectedRoute = path.startsWith("/services/") ? "/services/$slug" : path;
    expect(matches.at(-1)?.routeId).toBe(expectedRoute);
  });
});
