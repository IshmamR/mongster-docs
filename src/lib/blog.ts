import { loader, type StaticSource } from "fumadocs-core/source";
import { blog } from "collections/server";

export const blogRoute = "/blog";

type BlogConfig = {
  pageData: {
    title: string;
    description: string;
    date: Date | string;
    author?: string;
    tags?: string[];
    getText(type: "processed" | "raw"): Promise<string>;
    [key: string]: unknown;
  };
  metaData: Record<string, never>;
};

const blogEntries = blog as unknown as Array<{
  info: { path: string; fullPath: string };
  [key: string]: unknown;
}>;

const blogSourceShape: StaticSource<BlogConfig> & {
  toFumadocsSource(): StaticSource<BlogConfig>;
} = {
  files: blogEntries.map((entry) => ({
    type: "page",
    path: entry.info.path,
    absolutePath: entry.info.fullPath,
    data: entry as unknown as BlogConfig["pageData"],
  })),
  toFumadocsSource() {
    return this;
  },
};

export const blogSource = loader({
  source: blogSourceShape,
  baseUrl: blogRoute,
});

export type BlogPage = (typeof blogSource)["$inferPage"];

export function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string") return value;
  return "";
}

export function blogMarkdownPathToSlugs(segs: string[]) {
  if (segs.length === 0) return [];

  const out = [...segs];
  out[out.length - 1] = out[out.length - 1].replace(/\.mdx?$/, "");
  return out;
}

export function blogSlugsToMarkdownPath(slugs: string[]) {
  const segments = [...slugs];
  if (segments.length === 0) {
    segments.push("index.md");
  } else {
    segments[segments.length - 1] += ".md";
  }

  return {
    segments,
    url: `${blogRoute}/${segments.join("/")}`,
  };
}

export async function getBlogLLMText(page: BlogPage) {
  const processed = await page.data.getText("processed");

  return `# ${page.data.title} (${page.url})

${processed}`;
}
