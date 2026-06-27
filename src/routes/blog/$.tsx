import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { DocsBody } from "fumadocs-ui/layouts/docs/page";
import { createServerFn } from "@tanstack/react-start";
import { Suspense } from "react";
import browserCollections from "collections/browser";
import { baseOptions } from "@/lib/layout.shared";
import {
  blogMarkdownPathToSlugs,
  blogSlugsToMarkdownPath,
  blogSource,
  toDateString,
} from "@/lib/blog";
import { useMDXComponents } from "@/components/mdx";

export const Route = createFileRoute("/blog/$")({
  beforeLoad: ({ params }) => {
    if (!params._splat) {
      throw redirect({ to: "/blog", replace: true });
    }
  },
  component: BlogPost,
  loader: async ({ params }) => {
    const data = await serverLoader({ data: params._splat ?? "" });
    await clientLoader.preload(data.path);
    return data;
  },
});

const serverLoader = createServerFn({
  method: "GET",
})
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const slugs = blogMarkdownPathToSlugs(slug.split("/"));
    const page = blogSource.getPage(slugs);
    if (!page) throw notFound();

    return {
      path: page.path,
      markdownUrl: blogSlugsToMarkdownPath(page.slugs).url,
      frontmatter: {
        title: page.data.title,
        description: page.data.description,
        date: toDateString(page.data.date),
        author: page.data.author,
        tags: page.data.tags,
      },
    };
  });

const clientLoader = browserCollections.blog.createClientLoader({
  component({ default: MDX }) {
    return (
      <DocsBody className="max-w-none">
        <MDX components={useMDXComponents()} />
      </DocsBody>
    );
  },
});

function BlogPost() {
  const { path, frontmatter } = Route.useLoaderData();
  const content = clientLoader.useContent(path);

  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto w-full max-w-(--fd-layout-width) px-4 py-12">
        <Link
          to="/blog"
          className="text-sm text-fd-muted-foreground hover:text-fd-foreground"
        >
          ← All posts
        </Link>

        <article
          id="nd-page"
          className="mt-6 flex w-full max-w-[900px] mx-auto flex-col gap-4 px-4 py-6 md:px-6 md:pt-8 xl:px-8 xl:pt-14"
        >
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3 text-sm text-fd-muted-foreground">
              <time dateTime={frontmatter.date}>{frontmatter.date}</time>
              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{frontmatter.tags.join(", ")}</span>
                </>
              )}
              {frontmatter.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{frontmatter.author}</span>
                </>
              )}
            </div>
            <h1 className="text-4xl font-semibold tracking-tight">
              {frontmatter.title}
            </h1>
            <p className="text-lg text-fd-muted-foreground">
              {frontmatter.description}
            </p>
          </header>

          <Suspense>{content}</Suspense>
        </article>
      </main>
    </HomeLayout>
  );
}
