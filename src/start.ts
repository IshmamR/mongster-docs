import { createMiddleware, createStart } from "@tanstack/react-start";
import { isMarkdownPreferred } from "fumadocs-core/negotiation";
import { redirect } from "@tanstack/react-router";
import { docsRoute } from "@/lib/shared";
import { blogRoute } from "@/lib/blog";
import { slugsToMarkdownPath } from "./lib/source";
import { blogSlugsToMarkdownPath } from "./lib/blog";

const markdownRoutes = [
  { prefix: docsRoute, toMarkdown: slugsToMarkdownPath },
  { prefix: blogRoute, toMarkdown: blogSlugsToMarkdownPath },
];

const llmMiddleware = createMiddleware().server(({ next, request }) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (!isMarkdownPreferred(request)) return next();

  for (const { prefix, toMarkdown } of markdownRoutes) {
    if (!pathname.startsWith(prefix)) continue;
    if (pathname.endsWith(".md")) return next();

    // Skip the index URLs (e.g. `/blog/` or `/blog`). They render the
    // HTML index and have no single-page markdown equivalent.
    const remainder = pathname.slice(prefix.length);
    if (remainder === "" || remainder === "/") return next();

    const slugs = remainder.split("/").filter((v) => v.length > 0);
    if (slugs.length === 0) return next();

    url.pathname = toMarkdown(slugs).url;
    throw redirect(url);
  }

  return next();
});

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [llmMiddleware],
  };
});
