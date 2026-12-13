"use client";

import { useEffect, useState, type ReactNode } from "react";

const ROWS: { key: string; value: ReactNode }[] = [
  { key: "name", value: "Gourav Anand" },
  { key: "role", value: "Software Engineer" },
  { key: "working", value: "Timbre" },
  { key: "base", value: "Delhi" },
  { key: "study", value: "B.Tech ECE, VIT" },
  { key: "likes", value: "anime, manhwa, devlogs" },
  { key: "addicted", value: "coffee" },
  { key: "open to", value: "collabs, coffee chats" },
  { key: "status", value: "building" },
];

const FADE_MASK = "linear-gradient(#000 75%, transparent)";

function Coffee() {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 20 22"
      fill="none"
      stroke="#fbbf24"
      strokeWidth="1.5"
      strokeLinecap="round"
      role="img"
      aria-label="hot coffee"
      style={{ marginLeft: 4, verticalAlign: -4, display: "inline-block" }}
    >
      <path d="M5 7c-2-2 2-3 0-6" className="wr-steam" style={{ animationDelay: "0s" }} />
      <path d="M9 7c-2-2 2-3 0-6" className="wr-steam" style={{ animationDelay: "0.5s" }} />
      <path d="M13 7c-2-2 2-3 0-6" className="wr-steam" style={{ animationDelay: "0.25s" }} />
      <path d="M2 10h13v5a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5z" />
      <path d="M15 11h1a2.5 2.5 0 0 1 0 5h-1.5" />
    </svg>
  );
}

/**
 * Click "$ whoami" to decode the ASCII portrait into the real one,
 * then print the profile lines one by one. Click again to close.
 * `children` is what shows while closed (name + tagline).
 */
export default function WhoamiReveal({
  accent,
  isDark,
  children,
}: {
  accent: string;
  isDark: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [opens, setOpens] = useState(0); // bumps on every open so the reveal replays
  const textPri = isDark ? "#e5e7eb" : "#111827";
  const SLIDE = 0.5; // height/opacity swap between name and reveal
  const DECODE = 2.2; // ASCII -> portrait crossfade length
  const START = SLIDE; // decode starts once the panel has opened
  const DONE = START + DECODE;

  // preload so the photo never pops in mid-fade
  useEffect(() => {
    ["/reveal/me.webp", "/reveal/me-ascii.webp"].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const toggle = () => {
    setOpen((o) => {
      if (!o) setOpens((n) => n + 1);
      return !o;
    });
  };

  return (
    <>
      <style>{`
        @keyframes wr-hide{to{visibility:hidden}}
        @keyframes wr-show{from{visibility:hidden}to{visibility:visible}}
        @keyframes wr-pulse{50%{opacity:.35}}
        @keyframes wr-cursor{50%{opacity:0}}
        @keyframes wr-steam{0%{opacity:0;transform:translateY(2px)}50%{opacity:1}100%{opacity:0;transform:translateY(-2px)}}
        @keyframes wr-rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @keyframes wr-gone{0%,40%{opacity:1}100%{opacity:0}}
        @keyframes wr-come{0%{opacity:0;filter:blur(6px)}70%,100%{opacity:1;filter:blur(0)}}
        .wr-steam{animation:wr-steam 1.6s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){
          .wr-anim,.wr-anim *{animation-duration:.01s!important;animation-delay:0s!important}
          .wr-steam{animation:none}
        }
      `}</style>

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="whoami-reveal"
        className="block text-sm mb-4 opacity-0 animate-[fadeup_0.4s_ease_0.2s_forwards] cursor-pointer hover:opacity-80"
        style={{ color: accent }}
      >
        $ whoami <span aria-hidden="true">▮</span>
      </button>

      {/* both panels stay mounted; rows animate 0fr <-> 1fr so height glides instead of jumping */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "0fr" : "1fr",
          opacity: open ? 0 : 1,
          transition: `grid-template-rows ${SLIDE}s ease, opacity ${SLIDE * 0.6}s ease`,
        }}
        aria-hidden={open}
      >
        <div style={{ minHeight: 0, overflow: open ? "hidden" : "visible" }}>{children}</div>
      </div>

      <div
        id="whoami-reveal"
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
          transition: `grid-template-rows ${SLIDE}s ease, opacity ${SLIDE}s ease`,
        }}
      >
        <div style={{ minHeight: 0, overflow: "hidden" }}>
          {opens > 0 && (
            <div
              key={opens}
              className="wr-anim flex flex-col sm:flex-row gap-6 sm:items-center pb-8"
            >
              {/* portrait: photo resolves out of the ASCII */}
              <div
                className="relative shrink-0 w-[260px] sm:w-[340px] aspect-[340/372]"
                style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/reveal/me-ascii.webp"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    animation: `wr-gone ${DECODE}s ease-in-out ${START}s both`,
                    filter: isDark ? undefined : "invert(1)",
                  }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/reveal/me.webp"
                  alt="Portrait of Gourav"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ animation: `wr-come ${DECODE}s ease-in-out ${START}s both` }}
                />
              </div>

              <div className="flex flex-col gap-3 text-sm">
                <div className="grid mb-1" role="status">
                  <span
                    aria-hidden="true"
                    style={{
                      gridArea: "1 / 1",
                      color: accent,
                      animation: `wr-hide 0s linear ${DONE}s forwards`,
                    }}
                  >
                    $ decode me.png ...
                  </span>
                  <span
                    style={{
                      gridArea: "1 / 1",
                      color: accent,
                      animation: `wr-show 0s linear ${DONE}s both`,
                    }}
                  >
                    ✓ me.png decoded successfully
                  </span>
                </div>

                {ROWS.map((row, i) => (
                  <div
                    key={row.key}
                    className="flex gap-4"
                    style={{
                      animation: `wr-rise 0.4s ease ${(DONE + 0.1 + i * 0.15).toFixed(2)}s both`,
                    }}
                  >
                    <span className="w-20 shrink-0" style={{ color: accent }}>
                      {row.key}
                    </span>
                    <span style={{ color: textPri }} className="sm:whitespace-nowrap">
                      {row.key === "status" ? (
                        <>
                          <span style={{ animation: "wr-pulse 1.4s ease-in-out infinite" }}>
                            {row.value}
                          </span>{" "}
                          <span
                            aria-hidden="true"
                            style={{
                              color: accent,
                              animation: "wr-cursor 1s step-end infinite",
                            }}
                          >
                            ▮
                          </span>
                        </>
                      ) : (
                        <>
                          {row.value}
                          {row.key === "addicted" && <Coffee />}
                        </>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}