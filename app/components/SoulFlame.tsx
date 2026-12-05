"use client";

import { useEffect, useRef, useState } from "react";

type Mood = "calm" | "happy" | "shocked" | "sleepy" | "angry";

// edge = outer fire, mid = flame body, core = hot centre, face = eyes and mouth
const COLORS: Record<
  Mood,
  { edge: string; mid: string; core: string; face: string }
> = {
  calm: { edge: "#16a34a", mid: "#4ade80", core: "#ecfdf5", face: "#064e3b" },
  happy: { edge: "#f59e0b", mid: "#fcd34d", core: "#fffbeb", face: "#78350f" },
  shocked: { edge: "#0891b2", mid: "#22d3ee", core: "#ecfeff", face: "#164e63" },
  sleepy: { edge: "#7c3aed", mid: "#a78bfa", core: "#f5f3ff", face: "#3b0764" },
  angry: { edge: "#dc2626", mid: "#fb7185", core: "#fff1f2", face: "#7f1d1d" },
};
const MOODS = Object.keys(COLORS) as Mood[];

// Three flame shapes with the same command structure, so they can morph
const F1 =
  "M62 4C58 22 78 26 86 36C90 30 90 24 88 18C102 32 106 48 102 68C100 94 82 108 60 108C36 108 18 92 18 68C18 52 26 42 34 34C34 42 36 46 42 48C38 28 48 14 62 4Z";
const F2 =
  "M54 8C60 24 74 22 84 32C92 28 96 20 96 12C106 30 100 50 102 68C102 94 82 108 60 108C36 108 18 92 18 68C18 54 20 40 28 28C30 40 36 44 44 44C36 28 42 18 54 8Z";
const F3 =
  "M68 6C60 20 76 28 84 40C88 36 92 30 94 24C100 38 110 50 102 70C98 94 82 108 60 108C36 108 18 92 18 68C16 50 30 46 38 38C36 44 36 50 40 52C40 30 54 18 68 6Z";

function pickMood(current: Mood): Mood {
  const others = MOODS.filter((m) => m !== current);
  return others[Math.floor(Math.random() * others.length)];
}

function Face({ mood }: { mood: Mood }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (mood === "happy") {
    return (
      <>
        <path d="M37 68Q45 55 53 68M67 68Q75 55 83 68" {...stroke} />
        <path d="M52 78Q60 92 68 78Z" fill="currentColor" />
      </>
    );
  }
  if (mood === "shocked") {
    return (
      <>
        <circle cx="45" cy="62" r="8" {...stroke} />
        <circle cx="75" cy="62" r="8" {...stroke} />
        <ellipse cx="60" cy="83" rx="5" ry="7" fill="currentColor" />
      </>
    );
  }
  if (mood === "sleepy") {
    return (
      <>
        <path d="M38 65H52M68 65H82M56 82H64" {...stroke} />
        <text x="80" y="52" fontSize="12" fill="currentColor">
          zz
        </text>
      </>
    );
  }
  if (mood === "angry") {
    return (
      <>
        <path
          d="M37 56L53 63Q51 72 45 72Q38 71 37 56ZM83 56L67 63Q69 72 75 72Q82 71 83 56Z"
          fill="currentColor"
        />
        <path d="M52 85L56 81L60 85L64 81L68 85" {...stroke} />
      </>
    );
  }
  return (
    <>
      <ellipse cx="45" cy="64" rx="6" ry="9" fill="currentColor" />
      <ellipse cx="75" cy="64" rx="6" ry="9" fill="currentColor" />
    </>
  );
}

export default function SoulFlame({ size = 72 }: { size?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const [mood, setMood] = useState<Mood>("calm");
  const [still, setStill] = useState(false);

  // mood and colour change only on a click or tap, and stay until the next one
  useEffect(() => {
    // restore the last mood, since plain <a href> links reload the page
    try {
      const saved = sessionStorage.getItem("sf-mood") as Mood | null;
      if (saved && MOODS.includes(saved)) setMood(saved);
    } catch {}

    const onClick = () => {
      setMood((current) => {
        const next = pickMood(current);
        try {
          sessionStorage.setItem("sf-mood", next);
        } catch {}
        return next;
      });
    };
    // capture phase, so elements that stop propagation still count
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  // follow the cursor
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);

    // rests in the bottom-right corner until the mouse moves (and on phones)
    const home = () => ({
      x: window.innerWidth - size - 16,
      y: window.innerHeight - size - 16,
    });
    let target = home();
    const pos = { ...target };
    let moved = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      moved = true;
      // sit below and right of the cursor, and stay inside the window
      target = {
        x: Math.min(e.clientX + 24, window.innerWidth - size - 4),
        y: Math.min(e.clientY + 18, window.innerHeight - size - 4),
      };
    };
    const onResize = () => {
      if (!moved) target = home();
    };

    const frame = () => {
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const ease = reduce ? 1 : 0.08;
      pos.x += dx * ease;
      pos.y += dy * ease;
      const tilt = reduce ? 0 : Math.max(-18, Math.min(18, dx * 0.12));
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${-tilt}deg)`;

      const lookX = Math.max(-5, Math.min(5, dx * 0.08));
      const lookY = Math.max(-4, Math.min(4, dy * 0.08));
      eyes.current?.setAttribute("transform", `translate(${lookX} ${lookY})`);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, [size]);

  const c = COLORS[mood];
  const SLOW = "2.4s ease-in-out";
  const stop = (color: string) => ({
    stopColor: color,
    transition: `stop-color ${SLOW}`,
  });
  // eased in and out between shapes, so the flame never snaps
  const morph = (values: string[], dur: string) =>
    !still && (
      <animate
        attributeName="d"
        dur={dur}
        values={values.join(";")}
        keyTimes="0;0.33;0.66;1"
        calcMode="spline"
        keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
        repeatCount="indefinite"
      />
    );

  return (
    <div
      ref={root}
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: size,
        height: size,
        zIndex: 60,
        pointerEvents: "none",
        // off screen until the first frame places it
        transform: "translate3d(-200px, -200px, 0)",
      }}
    >
      <style>{`
        @keyframes sf-bob { 0%, 100% { translate: 0 -3px } 50% { translate: 0 4px } }
        @keyframes sf-rise { 0% { translate: 0 10px; opacity: 0 } 30% { opacity: .9 } 100% { translate: 4px -34px; opacity: 0 } }
        @keyframes sf-glow { 0%, 100% { opacity: .75 } 50% { opacity: 1 } }
        .sf-bob { animation: sf-bob 3.6s ease-in-out infinite }
        .sf-ember { animation: sf-rise 2.8s ease-out infinite }
        .sf-glow { animation: sf-glow 2.7s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .sf-bob, .sf-ember, .sf-glow { animation: none } }
      `}</style>

      <svg
        className="sf-bob"
        viewBox="0 0 120 120"
        width={size}
        height={size}
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id="sf-halo">
            <stop offset="0" style={stop(c.mid)} stopOpacity="0.45" />
            <stop offset="1" style={stop(c.mid)} stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="sf-body"
            cx="60"
            cy="76"
            r="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" style={stop(c.core)} />
            <stop offset="0.35" style={stop(c.mid)} />
            <stop offset="0.75" style={stop(c.edge)} />
            <stop offset="1" style={stop(c.edge)} stopOpacity="0.35" />
          </radialGradient>
          <radialGradient id="sf-core">
            <stop offset="0" style={stop(c.core)} />
            <stop offset="0.6" style={stop(c.core)} stopOpacity="0.85" />
            <stop offset="1" style={stop(c.core)} stopOpacity="0" />
          </radialGradient>
          <filter id="sf-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        <circle className="sf-glow" cx="60" cy="68" r="78" fill="url(#sf-halo)" />

        {/* blurred copy behind gives the fire a soft edge */}
        <path d={F2} fill="url(#sf-body)" filter="url(#sf-soft)">
          {morph([F2, F3, F1, F2], "2.3s")}
        </path>
        <path d={F1} fill="url(#sf-body)">
          {morph([F1, F2, F3, F1], "1.8s")}
        </path>
        <g transform="translate(15 26) scale(0.75)">
          <path d={F3} fill="url(#sf-body)" opacity="0.55">
            {morph([F3, F1, F2, F3], "1.4s")}
          </path>
        </g>
        <ellipse cx="60" cy="73" rx="36" ry="33" fill="url(#sf-core)" />

        {/* all faces stay mounted so one can fade into the next */}
        <g ref={eyes}>
          {MOODS.map((m) => (
            <g
              key={m}
              style={{
                color: COLORS[m].face,
                opacity: m === mood ? 1 : 0,
                // old face leaves first, then the new one arrives
                transition:
                  m === mood
                    ? "opacity 0.9s ease-in-out 0.5s"
                    : "opacity 0.6s ease-in-out",
              }}
            >
              <Face mood={m} />
            </g>
          ))}
        </g>

        {[
          { x: 16, y: 42, r: 2.2, delay: "0s" },
          { x: 106, y: 32, r: 1.8, delay: "0.9s" },
          { x: 92, y: 10, r: 1.4, delay: "1.8s" },
        ].map((e) => (
          <circle
            key={e.x}
            className="sf-ember"
            cx={e.x}
            cy={e.y}
            r={e.r}
            style={{
              fill: c.mid,
              transition: `fill ${SLOW}`,
              animationDelay: e.delay,
            }}
          />
        ))}
      </svg>
    </div>
  );
}