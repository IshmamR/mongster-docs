import {
  rehypeCodeDefaultOptions,
  remarkSteps,
} from "fumadocs-core/mdx-plugins";
import {
  defineConfig,
  defineCollections,
  defineDocs,
} from "fumadocs-mdx/config";
import { transformerTwoslash } from "fumadocs-twoslash";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export const blog = defineCollections({
  dir: "content/blog",
  type: "doc",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z
      .union([z.string(), z.date()])
      .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
  postprocess: {
    includeProcessedMarkdown: true,
  },
});

function getPackageManagers() {
  const pkgManagers = ["npm", "yarn", "pnpm", "bun", "deno"];
  return pkgManagers.map((manager) => ({
    name: manager,
    command: (cmd: string) => {
      const packages = cmd.split("i")[1].trim();
      switch (manager) {
        case "yarn":
        case "pnpm":
        case "bun":
          return `${manager} add ${packages}`;
        case "deno":
          return "deno add jsr:@mongster/mongster";

        default:
          return cmd;
      }
    },
  }));
}

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkSteps],
    remarkNpmOptions: {
      packageManagers: getPackageManagers(),
      persist: { id: "package-manager" },
    },
    rehypeCodeOptions: {
      themes: {
        light: "vitesse-light",
        dark: "github-dark",
      },
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        transformerTwoslash({
          twoslashOptions: {
            compilerOptions: {
              noErrorTruncation: true,
            },
          },
        }),
      ],
      langs: ["js", "jsx", "ts", "tsx"],
    },
  },
});
