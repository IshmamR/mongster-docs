import { createFileRoute, notFound } from "@tanstack/react-router";
import { getBlogLLMText, blogMarkdownPathToSlugs, blogSource } from "@/lib/blog";

export const Route = createFileRoute("/blog/{$}.md")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const slugs = blogMarkdownPathToSlugs(params._splat?.split("/") ?? []);
        const page = blogSource.getPage(slugs);
        if (!page) throw notFound();

        return new Response(await getBlogLLMText(page), {
          headers: {
            "Content-Type": "text/markdown",
          },
        });
      },
    },
  },
});
