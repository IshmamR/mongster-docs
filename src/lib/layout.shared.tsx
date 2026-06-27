import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";

const npmIcon = (
  <svg
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
    fill-rule="evenodd"
    clip-rule="evenodd"
    stroke-linejoin="round"
    stroke-miterlimit="2"
  >
    <g fill-rule="nonzero">
      <path d="M10.999 500.999v-490h490v490h-490z" fill="#c12127" />
      <path
        d="M102.874 102.874h306.25v306.25h-61.25v-245h-91.875v245H102.874v-306.25z"
        fill="#fff"
      />
    </g>
  </svg>
);

const jsrIcon = (
  <svg
    fill="#F7DF1E"
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>JSR</title>
    <path d="M3.692 5.538v3.693H0v7.384h7.385v1.847h12.923v-3.693H24V7.385h-7.385V5.538Zm1.846 1.847h1.847v7.384H1.846v-3.692h1.846v1.846h1.846zm3.693 0h5.538V9.23h-3.692v1.846h3.692v5.538H9.231V14.77h3.692v-1.846H9.231Zm7.384 1.846h5.539v3.692h-1.846v-1.846h-1.846v5.538h-1.847z" />
  </svg>
);

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <div className="flex gap-1 items-center">
          <img src="/mongster.png" width={34} height={34} />
          <p className="text-fd-primary text-xl">{appName}</p>
        </div>
      ),
      transparentMode: "top",
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      {
        type: "main",
        text: "Docs",
        url: "/docs",
        active: "nested-url",
      },
      {
        type: "main",
        text: "Blog",
        url: "/blog",
        active: "nested-url",
      },
      {
        type: "icon",
        label: "npm",
        text: "npm",
        url: "https://www.npmjs.com/package/mongster",
        icon: npmIcon,
        external: true,
        secondary: true,
      },
      {
        type: "icon",
        label: "jsr",
        text: "jsr",
        url: "https://jsr.io/@mongster/mongster",
        icon: jsrIcon,
        external: true,
        secondary: true,
      },
    ],
  };
}
