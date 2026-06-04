import { createFileRoute, Link } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import {
  BookOpen,
  Braces,
  Database,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { baseOptions } from "@/lib/layout.shared";
import { gitConfig } from "@/lib/shared";
import { SourceOfTruthShowcase } from "@/components/home/source-of-truth";
import HeroInstallSnippet from "@/components/home/snippets/hero-install.mdx";
import HeroPreviewSnippet from "@/components/home/snippets/hero-preview.mdx";
import StepInstallSnippet from "@/components/home/snippets/step-install.mdx";
import StepSchemaSnippet from "@/components/home/snippets/step-schema.mdx";
import StepQuerySnippet from "@/components/home/snippets/step-query.mdx";
import { getMDXComponents } from "@/components/mdx";

export const Route = createFileRoute("/")({
  component: Home,
});

const heroProof = [
  "Single schema declaration",
  "Typed aggregations builders",
  "Populate with a single trip",
];

const featureCards = [
  {
    title: "One schema, many outputs",
    description:
      "M.schema drives runtime validation, stored document types, input types, refs, timestamps, and index metadata from one place.",
    href: "guides/schema",
    icon: Braces,
  },
  {
    title: "Typed aggregation builder",
    description:
      "Group, project, unwind, and lookup without dropping back to loose result shapes every time a pipeline changes.",
    href: "guides/aggregation",
    icon: Sparkles,
  },
  {
    title: "Transaction-scoped models",
    description:
      "Use ctx.use(Model) inside a transaction and keep the same mental model while sessions are wired automatically.",
    href: "guides/transactions",
    icon: Workflow,
  },
  {
    title: "Typed populate",
    description:
      'Declare "relations" with objectId().ref(() => Model), then populate with typed selection paths instead of guesswork.',
    href: "guides/populate",
    icon: GitBranch,
  },
  {
    title: "Hooks without magic fog",
    description:
      "Schema and model hooks stay explicit, sequential, and useful for auditing, normalization, and derived writes.",
    href: "guides/hooks",
    icon: ShieldCheck,
  },
];

const ecosystemCards = [
  {
    title: "Official MongoDB driver core",
    description:
      "Keep MongoDB semantics instead of hiding them under a second abstraction stack.",
    href: "api/client",
    icon: Database,
  },
  {
    title: "Hono and API edges",
    description:
      "Schema-first models and runtime validation fit lightweight APIs without ceremony.",
    href: "recipes/with-hono",
    icon: Workflow,
  },
  {
    title: "TanStack Start apps",
    description:
      "Use Mongster in server functions while keeping return shapes serializable and typed.",
    href: "recipes/with-tanstack-start",
    icon: Terminal,
  },
  {
    title: "Next.js apps",
    description:
      "Drop models into server-side code, keep MongoDB close, and still get disciplined TS ergonomics.",
    href: "recipes/with-next-jsx",
    icon: BookOpen,
  },
];

const buildSteps = [
  {
    step: "01",
    title: "Install on top of the real driver",
    kind: "Terminal",
    Code: StepInstallSnippet,
    description:
      "Mongster wraps the official MongoDB driver instead of replacing it with a separate persistence model.",
  },
  {
    step: "02",
    title: "Define one schema",
    kind: "Schema",
    Code: StepSchemaSnippet,
    description:
      "Add validation rules, refs, defaults, and indexes once, then let types and runtime checks follow.",
  },
  {
    step: "03",
    title: "Query with Mongo semantics",
    kind: "Query",
    Code: StepQuerySnippet,
    description:
      "Keep Mongo-style filters, add typed projections, populate, aggregation, hooks, and transaction helpers.",
  },
];

const sourceOfTruthPanels = [
  {
    label: "Runtime validation",
    title: "Reject bad writes before they hit MongoDB",
    description:
      "Rules, defaults, refs, and timestamps stay in the schema, so invalid payloads fail before they become messy data.",
    lines: [10, 11, 12, 13, 14],
    details: [
      "One write path enforces field rules and default values.",
      "Ref fields stay explicit at the boundary instead of becoming loose strings.",
      "Timestamps remain automatic without extra DTO plumbing.",
    ],
    note: "This is the contract your handlers feel immediately: fewer parallel validators, less drift.",
    icon: ShieldCheck,
  },
  {
    label: "Stored document shape",
    title: "M.infer tracks what actually lands in MongoDB",
    description:
      "Stored document types reflect timestamps, BSON values, defaults, and refs without a second hand-written interface.",
    lines: [11, 12, 14, 16],
    details: [
      "The stored type grows with schema metadata instead of stale interfaces.",
      "Query results stay aligned with the shape Mongster persists.",
      "You can inspect the inferred fields directly through twoslash hover.",
    ],
    note: "The type that matters most is the one in the database. This keeps it attached to the source definition.",
    icon: Database,
  },
  {
    label: "Input shape",
    title: "M.inferInput keeps create payloads honest",
    description:
      "Write types stay narrower than stored types, so generated fields and runtime defaults do not leak into form handlers or APIs.",
    lines: [10, 11, 12, 17, 20, 21, 22, 23, 24],
    details: [
      "Required fields stay obvious at the call site.",
      "Optional defaults remain optional on input, not after persistence.",
      "Handlers get a shape meant for writing, not a database echo.",
    ],
    note: "This is where strictness stops being theory and starts cleaning up real request code.",
    icon: Braces,
  },
  {
    label: "Indexes and refs",
    title: "Query metadata grows from the same schema",
    description:
      "Unique indexes, populate paths, and syncable model metadata stay next to the fields that define them.",
    lines: [12, 13, 18, 26],
    details: [
      "Index intent stays visible beside the relevant field definition.",
      "Populate paths come from declared refs instead of string guesswork.",
      "syncIndexes() stays aligned with the schema that authored it.",
    ],
    note: "The same file that defines your fields also defines how query ergonomics and index maintenance behave.",
    icon: GitBranch,
  },
] as const;

function DocsActionLink({
  className,
  label,
  slug,
}: {
  className?: string;
  label: string;
  slug: string;
}) {
  return (
    <Link to="/docs/$" params={{ _splat: slug }} className={className}>
      {label}
    </Link>
  );
}

function Home() {
  const mdxComponents = getMDXComponents();

  return (
    <HomeLayout {...baseOptions()} className="landing-layout">
      <div className="landing-root">
        <section className="landing-section landing-hero">
          <div className="landing-hero-copy">
            <p className="landing-kicker">
              Type-safe MongoDB ODM on top of official driver
            </p>
            <h1 className="landing-title">
              <span className="text-fd-primary">MongoDB</span> with Types!
            </h1>
            <h2 className="landing-lede">
              Mongster keeps the MongoDB driver's mental model intact, then
              layers runtime validation, typed aggregation, typed populate,
              hooks, and transaction-scoped models on top.
            </h2>

            <div className="landing-actions">
              <DocsActionLink
                slug="getting-started/quick-start"
                label="Get Started"
                className="landing-button is-primary"
              />
              <DocsActionLink
                slug="api"
                label="Explore API"
                className="landing-button"
              />
              <a
                href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
                target="_blank"
                rel="noreferrer noopener"
                className="landing-button is-ghost"
              >
                GitHub
              </a>
            </div>

            <HeroInstallSnippet components={getMDXComponents()} />

            <div className="landing-proof-grid">
              {heroProof.map((item) => (
                <article key={item} className="landing-proof-card">
                  <p className="landing-proof-value">{item}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="landing-hero-visual">
            <div className="landing-code-frame landing-hero-code-frame">
              <HeroPreviewSnippet components={mdxComponents} />
            </div>

            <div className="landing-mini-grid">
              <article className="landing-mini-card">
                <p className="landing-eyebrow">Strict enough to matter</p>
                <h2 className="landing-mini-heading mt-2!">
                  Schema-first w/o hiding MongoDB
                </h2>
                <p className="landing-detail-copy">
                  Validation, refs, default values, timestamps, and index
                  metadata stay in <strong>one</strong> definition.
                </p>
              </article>
              <article className="landing-mini-card">
                <p className="landing-mini-title">Official driver underneath</p>
                <p className="landing-detail-copy">
                  No fake relational mental model. Just MongoDB, sharpened for
                  <strong> TypeScript</strong>.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section-header">
            <p className="landing-kicker">Why Mongster ?</p>
            <h2 className="landing-section-title">
              Features that you{" "}
              <span className="border-b-3 border-b-fd-primary">need</span>
            </h2>
            <p className="landing-section-lede">
              Capabilities that feel most different in practice: <br />
              The ones that remove duplicated types, keep MongoDB expressive,
              <br />
              and still give you <strong>guardrails</strong>
            </p>
          </div>

          <div className="landing-feature-grid">
            {featureCards.map((feature) => {
              const Icon = feature.icon;

              return (
                <article key={feature.title} className="landing-feature-card">
                  <div className="landing-feature-icon">
                    <Icon size={18} />
                  </div>
                  <h3 className="landing-feature-title">{feature.title}</h3>
                  <p className="landing-feature-body">{feature.description}</p>
                  <DocsActionLink
                    slug={feature.href}
                    label="Read section"
                    className="landing-inline-link"
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section-header">
            <p className="landing-kicker">Single source of truth</p>
            <h2 className="landing-section-title">
              One schema fans out into the parts that usually drift
            </h2>
            <p className="landing-section-lede">
              Inspired by some of the best schema-centric TypeScript libraries,
              but tuned for MongoDB. The same definition powers runtime
              validation, document types, input types, refs, and indexes.
            </p>
          </div>
          <SourceOfTruthShowcase panels={sourceOfTruthPanels} />
        </section>

        <section className="landing-section">
          <div className="landing-section-header">
            <p className="landing-kicker">Fits your stack</p>
            <h2 className="landing-section-title">
              Built for modern TypeScript apps
            </h2>
            <p className="landing-section-lede">
              Use Mongster where MongoDB teams already live: API servers,
              TanStack Start, Next.js, or lean edge apps that still want strong
              type guarantees.
            </p>
          </div>

          <div className="landing-stack-grid">
            {ecosystemCards.map((card) => {
              const Icon = card.icon;

              return (
                <article key={card.title} className="landing-stack-card">
                  <div className="landing-feature-icon">
                    <Icon size={18} />
                  </div>
                  <h3 className="landing-feature-title">{card.title}</h3>
                  <p className="landing-feature-body">{card.description}</p>
                  <DocsActionLink
                    slug={card.href}
                    label="Open guide"
                    className="landing-inline-link"
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section-header">
            <p className="landing-kicker">Get moving fast</p>
            <h2 className="landing-section-title">
              From installation to first typed query in 3 moves
            </h2>
            <p className="landing-section-lede">
              Landing pages should reduce hesitation. These are the first three
              actions most visitors want before they commit to reading the full
              docs.
            </p>
          </div>

          <div className="landing-steps-grid">
            {buildSteps.map((step) => {
              const Code = step.Code;

              return (
                <article key={step.step} className="landing-step-card h-min">
                  <span className="landing-step-number">{step.step}</span>
                  <p className="landing-step-kind">{step.kind}</p>
                  <h3 className="landing-feature-title">{step.title}</h3>
                  <div className="landing-code-frame landing-step-frame">
                    <Code components={mdxComponents} />
                  </div>
                  <p className="landing-feature-body">{step.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="landing-section landing-cta-card">
          <div>
            <p className="landing-kicker">Start strict. Stay fast.</p>
            <h2 className="landing-section-title mb-2!">
              Build on MongoDB w/o giving up type integrity.
            </h2>
            <p className="landing-section-lede">
              Read the quick start, inspect the API surface, or drop Mongster
              into your next TypeScript app and let one schema hold the line.
            </p>
          </div>
          <div>
            <div className="flex justify-center mb-6">
              <img
                src="/mongster.png"
                width={110}
                height={110}
                className="cursor-pointer active:scale-95"
              />
            </div>
            <div className="landing-actions">
              <DocsActionLink
                slug="getting-started/quick-start"
                label="Open Quick Start"
                className="landing-button is-primary"
              />
              <DocsActionLink
                slug="api"
                label="Browse API"
                className="landing-button"
              />
              <a
                href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
                target="_blank"
                rel="noreferrer noopener"
                className="landing-button is-ghost"
              >
                View source
              </a>
            </div>
          </div>
        </section>

        <footer className="border border-fd-border bg-fd-card rounded-xs p-4">
          <p className="text-fd-muted-foreground text-center">
            Compiled with ❤️ by&nbsp;
            <a
              href="https://github.com/IshmamR"
              target="_blank"
              rel="noreferrer noopener"
              className="bg-fd-secondary hover:bg-fd-accent"
            >
              Ishmam
            </a>
          </p>
        </footer>
      </div>
    </HomeLayout>
  );
}
