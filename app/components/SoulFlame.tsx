"use client";

import { useEffect, useRef, useState } from "react";

type Mood =
  | "calm" | "happy" | "love" | "excited" | "wink" | "cool" | "shy"
  | "ghost" | "pumpkin" | "witch"
  | "angry" | "shocked" | "sleepy" | "sad" | "scared" | "annoyed" | "dizzy"
  | "vampire" | "skull" | "zombie";
type Theme = "light" | "dark";

// edge = outer fire, mid = flame body, core = hot centre, face = eyes and mouth
const COLORS: Record<
  Mood,
  { edge: string; mid: string; core: string; face: string }
> = {
  calm: { edge: "#16a34a", mid: "#4ade80", core: "#ecfdf5", face: "#064e3b" },
  happy: { edge: "#f59e0b", mid: "#fcd34d", core: "#fffbeb", face: "#78350f" },
  love: { edge: "#db2777", mid: "#f472b6", core: "#fdf2f8", face: "#831843" },
  shocked: { edge: "#0891b2", mid: "#22d3ee", core: "#ecfeff", face: "#164e63" },
  sleepy: { edge: "#7c3aed", mid: "#a78bfa", core: "#f5f3ff", face: "#3b0764" },
  angry: { edge: "#dc2626", mid: "#fb7185", core: "#fff1f2", face: "#7f1d1d" },
  sad: { edge: "#2563eb", mid: "#60a5fa", core: "#eff6ff", face: "#1e3a8a" },
  scared: { edge: "#475569", mid: "#94a3b8", core: "#f8fafc", face: "#0f172a" },
  annoyed: { edge: "#ea580c", mid: "#fb923c", core: "#fff7ed", face: "#7c2d12" },
  dizzy: { edge: "#4d7c0f", mid: "#a3e635", core: "#f7fee7", face: "#365314" },
  excited: { edge: "#ea580c", mid: "#fbbf24", core: "#fffbeb", face: "#7c2d12" },
  wink: { edge: "#0d9488", mid: "#2dd4bf", core: "#f0fdfa", face: "#134e4a" },
  cool: { edge: "#4f46e5", mid: "#818cf8", core: "#eef2ff", face: "#1e1b4b" },
  shy: { edge: "#e11d48", mid: "#fda4af", core: "#fff1f2", face: "#881337" },
  vampire: { edge: "#450a0a", mid: "#9f1239", core: "#e5e7eb", face: "#111827" },
  skull: { edge: "#374151", mid: "#9ca3af", core: "#f9fafb", face: "#111827" },
  zombie: { edge: "#3f6212", mid: "#84cc16", core: "#d9f99d", face: "#1a2e05" },
  ghost: { edge: "#64748b", mid: "#cbd5e1", core: "#ffffff", face: "#1e293b" },
  pumpkin: { edge: "#9a3412", mid: "#f97316", core: "#fed7aa", face: "#431407" },
  witch: { edge: "#3b0764", mid: "#9333ea", core: "#bbf7d0", face: "#3b0764" },
};
const MOODS = Object.keys(COLORS) as Mood[];

// light mode shows only negative moods, dark mode only positive ones.
// The first mood in each list is the one shown when you enter that theme.
const THEME_MOODS: Record<Theme, Mood[]> = {
  light: ["angry", "shocked", "sleepy", "sad", "scared", "annoyed", "dizzy"],
  dark: ["calm", "happy", "love", "excited", "wink", "cool", "shy"],
};

// spooky surprises that turn up now and then
const RARE_MOODS: Record<Theme, Mood[]> = {
  light: ["vampire", "skull", "zombie"],
  dark: ["ghost", "pumpkin", "witch"],
};
// chance that a click brings a rare one (0.15 = about 1 in 7)
const RARE_CHANCE = 0.15;

// Three flame shapes with the same command structure, so they can morph
const F1 =
  "M62 4C58 22 78 26 86 36C90 30 90 24 88 18C102 32 106 48 102 68C100 94 82 108 60 108C36 108 18 92 18 68C18 52 26 42 34 34C34 42 36 46 42 48C38 28 48 14 62 4Z";
const F2 =
  "M54 8C60 24 74 22 84 32C92 28 96 20 96 12C106 30 100 50 102 68C102 94 82 108 60 108C36 108 18 92 18 68C18 54 20 40 28 28C30 40 36 44 44 44C36 28 42 18 54 8Z";
const F3 =
  "M68 6C60 20 76 28 84 40C88 36 92 30 94 24C100 38 110 50 102 70C98 94 82 108 60 108C36 108 18 92 18 68C16 50 30 46 38 38C36 44 36 50 40 52C40 30 54 18 68 6Z";

// a small heart centred on 0,0, used for the love eyes
const HEART = "M0 7C-9 1-10-4-7-7C-4-9-1-8 0-5C1-8 4-9 7-7C10-4 9 1 0 7Z";

function pickMood(current: Mood, theme: Theme): Mood {
  const pool =
    Math.random() < RARE_CHANCE ? RARE_MOODS[theme] : THEME_MOODS[theme];
  const others = pool.filter((m) => m !== current);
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
  if (mood === "love") {
    return (
      <>
        <path d={HEART} transform="translate(45 65)" fill="currentColor" />
        <path d={HEART} transform="translate(75 65)" fill="currentColor" />
        <path d="M52 80Q60 89 68 80" {...stroke} />
      </>
    );
  }
  if (mood === "sad") {
    return (
      <>
        <path d="M38 58L52 53M68 53L82 58M50 87Q60 76 70 87" {...stroke} />
        <circle cx="45" cy="66" r="5" fill="currentColor" />
        <circle cx="75" cy="66" r="5" fill="currentColor" />
        <path d="M80 72Q86 81 80 83Q74 81 80 72Z" fill="#2563eb" />
      </>
    );
  }
  if (mood === "scared") {
    return (
      <>
        <circle cx="45" cy="63" r="9" {...stroke} />
        <circle cx="75" cy="63" r="9" {...stroke} />
        <circle cx="45" cy="63" r="2" fill="currentColor" />
        <circle cx="75" cy="63" r="2" fill="currentColor" />
        <path d="M48 85L53 81L58 85L63 81L68 85L72 82" {...stroke} />
      </>
    );
  }
  if (mood === "annoyed") {
    return (
      <>
        <path d="M37 60H53M67 60H83M51 83L69 80" {...stroke} />
        <circle cx="45" cy="66" r="5" fill="currentColor" />
        <circle cx="75" cy="66" r="5" fill="currentColor" />
      </>
    );
  }
  if (mood === "dizzy") {
    return (
      <path
        d="M39 58L51 70M51 58L39 70M69 58L81 70M81 58L69 70M48 84Q54 78 60 84Q66 90 72 84"
        {...stroke}
      />
    );
  }
  if (mood === "excited") {
    return (
      <path
        d="M45 54L48 61L55 64L48 67L45 74L42 67L35 64L42 61ZM75 54L78 61L85 64L78 67L75 74L72 67L65 64L72 61ZM48 78Q60 98 72 78Z"
        fill="currentColor"
      />
    );
  }
  if (mood === "wink") {
    return (
      <>
        <circle cx="45" cy="64" r="6" fill="currentColor" />
        <path d="M68 66Q75 58 82 66M50 79Q60 90 70 79" {...stroke} />
      </>
    );
  }
  if (mood === "cool") {
    return (
      <>
        <path
          d="M34 58H57V65Q54 73 45 73Q36 73 34 58ZM63 58H86Q84 73 75 73Q66 73 63 65Z"
          fill="currentColor"
        />
        <path d="M56 61H64M52 83Q62 89 70 80" {...stroke} />
      </>
    );
  }
  if (mood === "shy") {
    return (
      <>
        <path d="M38 66Q45 58 52 66M68 66Q75 58 82 66M54 81Q60 86 66 81" {...stroke} />
        <ellipse cx="36" cy="77" rx="7" ry="4" fill="#fb7185" />
        <ellipse cx="84" cy="77" rx="7" ry="4" fill="#fb7185" />
      </>
    );
  }
  if (mood === "vampire") {
    return (
      <>
        <path d="M30 52Q42 40 60 56Q78 40 90 52Q76 48 60 64Q44 48 30 52Z" fill="#1f2937" />
        <circle cx="46" cy="66" r="5" fill="#b91c1c" />
        <circle cx="74" cy="66" r="5" fill="#b91c1c" />
        <path d="M46 82Q60 78 74 82" {...stroke} />
        <path d="M50 81L54 92L58 80ZM62 80L66 92L70 81Z" fill="#fff" stroke="currentColor" strokeWidth="1.5" />
      </>
    );
  }
  if (mood === "skull") {
    return (
      <>
        <ellipse cx="45" cy="64" rx="10" ry="11" fill="currentColor" />
        <ellipse cx="75" cy="64" rx="10" ry="11" fill="currentColor" />
        <path d="M60 73L55 82H65Z" fill="currentColor" />
        <path d="M45 91H75M51 87V95M60 87V95M69 87V95" {...stroke} strokeWidth={2.5} />
      </>
    );
  }
  if (mood === "zombie") {
    return (
      <>
        <path d="M40 38L58 48M45 37L41 44M52 41L48 48" {...stroke} strokeWidth={2.5} />
        <circle cx="45" cy="65" r="9" fill="#fff" stroke="currentColor" strokeWidth="2" />
        <circle cx="45" cy="65" r="3" fill="currentColor" />
        <path d="M68 61L80 71M80 61L68 71M46 86Q54 80 60 86Q66 91 76 83" {...stroke} />
      </>
    );
  }
  if (mood === "ghost") {
    return (
      <>
        <ellipse cx="46" cy="62" rx="6" ry="9" fill="currentColor" />
        <ellipse cx="74" cy="62" rx="6" ry="9" fill="currentColor" />
        <ellipse cx="60" cy="84" rx="8" ry="9" fill="currentColor" />
        <ellipse cx="35" cy="76" rx="6" ry="4" fill="#f9a8d4" />
        <ellipse cx="85" cy="76" rx="6" ry="4" fill="#f9a8d4" />
      </>
    );
  }
  if (mood === "pumpkin") {
    return (
      <>
        <path d="M54 40L58 24L68 28L66 40Z" fill="#4d7c0f" />
        <path d="M46 54L55 69H37ZM74 54L83 69H65ZM36 77Q60 86 84 77Q76 98 60 97Q44 98 36 77Z" fill="currentColor" />
        <path d="M50 80H57V87H50ZM64 90H71V96H64Z" fill="#fed7aa" />
      </>
    );
  }
  if (mood === "witch") {
    return (
      <>
        <path d="M26 48Q60 36 94 48Q60 56 26 48ZM42 45L64 6L78 45Z" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1.5" />
        <path d="M46 37H75L77 43H43Z" fill="#f59e0b" />
        <path d="M38 68Q45 60 52 68M68 68Q75 60 82 68M48 80Q60 94 72 80" {...stroke} />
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

// reads a "dark"/"light" class or data-theme on <html>, else the device setting
function readTheme(saved: Theme | null): Theme {
  const html = document.documentElement;
  const attr = html.getAttribute("data-theme");
  if (html.classList.contains("dark") || attr === "dark") return "dark";
  if (html.classList.contains("light") || attr === "light") return "light";
  // a site toggle that was dark and has removed its class is now light
  if (saved === "dark" && html.dataset.sfToggle) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function SoulFlame({ size = 72 }: { size?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const theme = useRef<Theme>("light");
  const [mood, setMood] = useState<Mood>("angry");
  const [still, setStill] = useState(false);

  // mood follows the theme, and changes within its group on a click or tap
  useEffect(() => {
    const html = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    let savedMood: Mood | null = null;
    let savedTheme: Theme | null = null;
    // restore the last mood, since plain <a href> links reload the page
    try {
      savedMood = sessionStorage.getItem("sf-mood") as Mood | null;
      savedTheme = sessionStorage.getItem("sf-theme") as Theme | null;
    } catch {}

    const save = (key: string, value: string) => {
      try {
        sessionStorage.setItem(key, value);
      } catch {}
    };

    const markToggle = () => {
      if (
        html.classList.contains("dark") ||
        html.getAttribute("data-theme") === "dark"
      ) {
        html.dataset.sfToggle = "1";
      }
    };

    markToggle();
    theme.current = readTheme(savedTheme);
    save("sf-theme", theme.current);

    // keep the saved mood only if the theme is unchanged and it belongs there;
    // otherwise start with the first one (angry in light mode)
    const group = THEME_MOODS[theme.current];
    const allowed = [...group, ...RARE_MOODS[theme.current]];
    const keep =
      savedTheme === theme.current && savedMood && allowed.includes(savedMood);
    setMood(keep ? (savedMood as Mood) : group[0]);

    const onThemeChange = () => {
      markToggle();
      const next = readTheme(theme.current);
      if (next === theme.current) return;
      theme.current = next;
      save("sf-theme", next);
      // dark to light always lands on angry first
      setMood(THEME_MOODS[next][0]);
    };

    const onClick = () => {
      const clickedIn = theme.current;
      setMood((current) => pickMood(current, clickedIn));
    };

    const observer = new MutationObserver(onThemeChange);
    observer.observe(html, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    media.addEventListener("change", onThemeChange);
    // capture phase, so elements that stop propagation still count
    window.addEventListener("click", onClick, true);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onThemeChange);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem("sf-mood", mood);
    } catch {}
  }, [mood]);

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