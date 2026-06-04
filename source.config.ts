import {
  rehypeCodeDefaultOptions,
  remarkSteps,
} from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { transformerTwoslash } from "fumadocs-twoslash";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    postprocess: {
      includeProcessedMarkdown: true,
    },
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
          return `# deno <2.8 \n${manager} add ${packages
            .split(" ")
            .map((pkg) => `npm:${pkg}`)
            .join(" ")} \n# deno >=2.8 \n${manager} add ${packages}
          `.trim();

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
