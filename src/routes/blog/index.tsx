import { createFileRoute, Link } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { createServerFn } from "@tanstack/react-start";
import { baseOptions } from "@/lib/layout.shared";
import { blogSource, toDateString } from "@/lib/blog";

export const Route = createFileRoute("/blog/")({
  component: BlogIndex,
  loader: async () => {
    const posts = await loadPosts();
    return { posts };
  },
});

const loadPosts = createServerFn({ method: "GET" }).handler(async () => {
  const pages = blogSource.getPages();
  return pages
    .map((page) => ({
      slug: page.slugs[0] ?? "",
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      date: toDateString(page.data.date),
      tags: page.data.tags,
    }))
    .sort((a, b) => {
      if (a.date === b.date) return 0;
      return a.date < b.date ? 1 : -1;
    });
});

function BlogIndex() {
  const { posts } = Route.useLoaderData();

  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto w-full max-w-(--fd-layout-width) px-4 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-semibold tracking-tight">Blog</h1>
          <p className="mt-3 text-lg text-fd-muted-foreground">
            Release notes, deep dives, and the occasional opinion.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="text-fd-muted-foreground">No posts yet.</p>
        ) : (
          <ul className="flex flex-col gap-6">
            {posts.map((post) => (
              <li
                key={post.slug}
                className="rounded-xl border bg-fd-card p-6 transition-colors hover:bg-fd-accent/30"
              >
                <Link
                  to="/blog/$"
                  params={{ _splat: post.slug }}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center gap-3 text-sm text-fd-muted-foreground">
                    <time dateTime={post.date}>{post.date}</time>
                    {post.tags && post.tags.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{post.tags.join(", ")}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-2xl font-medium text-fd-foreground">
                    {post.title}
                  </h2>
                  <p className="text-fd-muted-foreground">{post.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </HomeLayout>
  );
}
