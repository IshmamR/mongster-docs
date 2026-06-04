"use client";

import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { getMDXComponents } from "@/components/mdx";
import SourceSharedSnippet from "@/components/home/snippets/source-shared.mdx";

type Panel = {
  label: string;
  title: string;
  description: string;
  lines: readonly number[];
  details: readonly string[];
  note: string;
  icon: LucideIcon;
};

export function SourceOfTruthShowcase({
  panels,
}: {
  panels: readonly Panel[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePanel = panels[activeIndex];
  const mdxComponents = getMDXComponents();
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = codeRef.current;

    if (!container) return;

    const block = container.querySelector(".shiki");
    const lines = Array.from(container.querySelectorAll<HTMLElement>(".line"));

    if (!block || lines.length === 0) return;

    block.classList.remove("has-focused");

    for (const line of lines) {
      line.classList.remove("highlighted", "focused");
    }

    for (const lineNumber of activePanel.lines) {
      const line = lines[lineNumber - 1];

      if (!line) continue;

      line.classList.add("highlighted", "focused");
    }

    if (activePanel.lines.length > 0) {
      block.classList.add("has-focused");
    }
  }, [activePanel.lines]);

  return (
    <div className="landing-source-shell">
      <div className="landing-source-code" ref={codeRef}>
        <SourceSharedSnippet components={mdxComponents} />
      </div>

      <div className="landing-source-side">
        <div
          className="landing-source-tabs"
          role="tablist"
          aria-label="Schema outputs"
        >
          {panels.map((panel, index) => {
            const Icon = panel.icon;

            return (
              <button
                key={panel.label}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                className={`landing-source-tab ${activeIndex === index ? "is-active" : ""}`}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <Icon size={16} />
                {panel.label}
              </button>
            );
          })}
        </div>

        <div className="landing-source-detail">
          <p className="landing-eyebrow">Single source of truth</p>
          <h3 className="landing-mini-heading">{activePanel.title}</h3>
          <p className="landing-detail-copy">{activePanel.description}</p>

          <div className="landing-source-output" role="list">
            {activePanel.details.map((detail) => (
              <div
                key={detail}
                className="landing-source-output-line"
                role="listitem"
              >
                {detail}
              </div>
            ))}
          </div>

          <p className="landing-source-note">{activePanel.note}</p>
        </div>
      </div>
    </div>
  );
}
