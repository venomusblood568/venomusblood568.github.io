"use client";

import { useState } from "react";

type Commit = {
  id: string;
  lane: "main" | "branch";
  title: string;
  meta: string;
  refLabel?: string;
  points: string[];
};

// Newest first, like `git log`
const COMMITS: Commit[] = [
  {
    id: "unity",
    lane: "main",
    refLabel: "(HEAD → main) merged: intern → full-time",
    title: "Software Development Engineer · Timbre",
    meta: "Sep 2025 – Present · Bangalore",
    points: [
      "Building scalable backend and frontend systems for internet infrastructure products.",
    ],
  },
  {
    id: "timbre",
    lane: "branch",
    refLabel: "(timbre/intern)",
    title: "Frontend Developer Intern · Timbre",
    meta: "Jul 2025 – Aug 2025 · Bangalore",
    points: [
      "Built responsive landing pages with modern UI/UX and consistent branding.",
      "Improved SEO score to 100 and boosted Core Web Vitals with Lighthouse scores of 90+.",
    ],
  },
  {
    id: "bel",
    lane: "main",
    title: "Bharat Electronics Limited (BEL)",
    meta: "Mil-Com Intern · Aug 2023 – Sep 2023 · Bangalore",
    points: [
      "Assisted in developing secure communication systems for defense applications.",
      "Improved documentation workflow and optimized testing cycle efficiency by 30%.",
    ],
  },
  {
    id: "diro",
    lane: "main",
    title: "DIRO",
    meta: "Research & Development Intern · Feb 2023 – Mar 2023 · Vellore",
    points: [
      "Conducted analysis of vehicle performance and cost for sustainable mobility.",
      "Migrated documentation workflows from Google Docs to Notion for better collaboration.",
    ],
  },
];

// Horizontal centre of each lane, in px
const MAIN_X = 7;
const BRANCH_X = 37;
const NODE_Y = 11;
const CURVE = 48;

// The graph is drawn row by row so it grows with wrapped or collapsed text
function Rail({
  index,
  main,
  branch,
}: {
  index: number;
  main: string;
  branch: string;
}) {
  const commit = COMMITS[index];
  const isHead = index === 0;
  const isLast = index === COMMITS.length - 1;
  const onBranch = commit.lane === "branch";
  // the commit just above a branch commit is its merge point
  const isMerge = COMMITS[index + 1]?.lane === "branch";
  const color = onBranch ? branch : main;

  const vertical = (x: number, c: string, style: React.CSSProperties) => (
    <span
      className="absolute w-0.5"
      style={{ left: x - 1, backgroundColor: c, ...style }}
    />
  );

  return (
    <div className="relative w-11 flex-shrink-0" aria-hidden="true">
      {/* main line */}
      {vertical(MAIN_X, main, {
        top: isHead ? NODE_Y : 0,
        ...(isLast ? { height: NODE_Y } : { bottom: 0 }),
      })}

      {/* branch merging back into main */}
      {isMerge && (
        <>
          <svg
            className="absolute left-0 z-10 overflow-visible"
            style={{ top: NODE_Y }}
            width="44"
            height={CURVE}
            fill="none"
          >
            <path
              d={`M${MAIN_X} 0 C${MAIN_X} 32 ${BRANCH_X} 16 ${BRANCH_X} ${CURVE}`}
              stroke={branch}
              strokeWidth="2"
            />
          </svg>
          {vertical(BRANCH_X, branch, { top: NODE_Y + CURVE, bottom: 0 })}
        </>
      )}

      {/* branch forking off main */}
      {onBranch && (
        <>
          {vertical(BRANCH_X, branch, { top: 0, bottom: CURVE - NODE_Y })}
          <svg
            className="absolute left-0 z-10 overflow-visible"
            // reach past this row, into the centre of the node below
            style={{ bottom: -NODE_Y }}
            width="44"
            height={CURVE}
            fill="none"
          >
            <path
              d={`M${BRANCH_X} 0 C${BRANCH_X} 32 ${MAIN_X} 16 ${MAIN_X} ${CURVE}`}
              stroke={branch}
              strokeWidth="2"
            />
          </svg>
        </>
      )}

      <span
        className="absolute z-20 rounded-full border-2"
        style={{
          width: isHead ? 14 : 12,
          height: isHead ? 14 : 12,
          left: (onBranch ? BRANCH_X : MAIN_X) - (isHead ? 7 : 6),
          top: NODE_Y - (isHead ? 7 : 6),
          borderColor: color,
          backgroundColor: isHead ? color : "var(--graph-bg)",
        }}
      />
    </div>
  );
}

export default function ExperienceGraph({
  isDark,
  accent,
}: {
  isDark: boolean;
  accent: string;
}) {
  const [closed, setClosed] = useState<Set<string>>(new Set());

  const branch = isDark ? "#fbbf24" : "#b45309";
  const textPri = isDark ? "#f0f0f0" : "#111827";
  const textMid = isDark ? "#9ca3af" : "#6b7280";

  const toggle = (id: string) =>
    setClosed((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div
      style={{ "--graph-bg": isDark ? "#0a0a0a" : "#f9fafb" } as React.CSSProperties}
    >
      <p className="text-[13px] mb-6" style={{ color: textMid }}>
        $ git log --graph --career
      </p>

      <ol>
        {COMMITS.map((c, i) => {
          const isOpen = !closed.has(c.id);
          return (
            <li key={c.id} className="flex gap-4">
              <Rail index={i} main={accent} branch={branch} />

              <div
                className={`flex-1 min-w-0 ${i === COMMITS.length - 1 ? "" : "pb-10"}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(c.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left"
                >
                  {c.refLabel && (
                    <span
                      className="block text-xs mb-1"
                      style={{ color: c.lane === "branch" ? branch : accent }}
                    >
                      {c.refLabel}
                    </span>
                  )}
                  <span
                    className="block text-base font-medium leading-snug"
                    style={{ color: textPri }}
                  >
                    {c.title}
                  </span>
                  <span className="block text-xs mt-1" style={{ color: textMid }}>
                    {c.meta}
                  </span>
                </button>

                {isOpen && (
                  <ul className="mt-3 space-y-2">
                    {c.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: textMid }}
                      >
                        <span style={{ color: accent }} aria-hidden="true">
                          ›
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}