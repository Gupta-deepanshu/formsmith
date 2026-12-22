import type { MetadataRoute } from "next";

/** AI training/answer crawlers: blocked everywhere (they add server load, not visitors). */
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Bytespider",
  "Amazonbot",
];

/**
 * Search engines may crawl the public pages (landing, /demo, /try). Everything else runs on
 * the server per request and has nothing to index: API routes, owners' pages, respondents'
 * forms (already noindex), auth and sign-in, and any URL with a query string.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/forms/", "/f/", "/auth/", "/sign-in", "/*?"] },
    ],
  };
}
