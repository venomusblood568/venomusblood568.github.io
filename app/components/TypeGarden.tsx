"use client";

import { useEffect, useRef } from "react";

type Props = { text: string; accent: string; isDark: boolean };
type Pt = [number, number];
type Leaf = { u: number; s: number; L: number };
type Stem = { P: Pt[]; d0: number; dur: number; tip: string; R: number; rot: number; lv: Leaf[] };
type Letter = { ch: string; b: number; id: number; els: Stem[]; x: number; tx: number; w: number; dead?: number };
type Fly = { x: number; y: number; sx: number; a: number; t0: number; pick: number };

const TYPES = ["rose", "daisy", "tulip", "aster", "bell", "rose", "daisy", "tulip"];
const SENT = "\u200b";

const eo = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const sm = (u: number) => {
  u = Math.max(0, Math.min(1, u));
  return u * u * (3 - 2 * u);
};
const rng = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const palette = (dark: boolean, accent: string) =>
  dark
    ? { bg: "#0a0a0a", tx: "#f0f0f0", g: accent, stem: "#2f9a5c", a1: "#fbbf24", a2: "#f472b6", a3: "#818cf8" }
    : { bg: "#f9fafb", tx: "#111827", g: accent, stem: "#15803d", a1: "#d97706", a2: "#db2777", a3: "#4f46e5" };
type Pal = ReturnType<typeof palette>;

type G = CanvasRenderingContext2D;

function rose(g: G, x: number, y: number, R: number, rot: number, C: Pal) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.fillStyle = C.g;
  [[0, -0.3, 0.55], [-0.5, 0, 0.55], [0.5, 0, 0.55], [-0.38, 0.3, 0.55], [0.4, 0.3, 0.55], [0, 0.15, 0.5]].forEach((p) => {
    g.beginPath();
    g.ellipse(p[0] * R, p[1] * R, p[2] * R, p[2] * R * 0.9, 0, 0, 7);
    g.fill();
  });
  g.strokeStyle = C.bg;
  g.lineWidth = Math.max(0.8, R * 0.05);
  g.lineCap = "round";
  g.beginPath();
  for (let i = 0; i <= 60; i++) {
    const u = i / 60, th = u * Math.PI * 6, q = R * (0.06 + 0.5 * u);
    if (i) g.lineTo(Math.cos(th) * q, Math.sin(th) * q * 0.8 - R * 0.1);
    else g.moveTo(0, 0);
  }
  g.stroke();
  g.restore();
}

function petals(g: G, n: number, rx: number, ry: number, cy: number, off = 0, spin = 0) {
  for (let i = 0; i < n; i++) {
    g.save();
    g.rotate((i / n) * 6.283 + off + spin);
    g.beginPath();
    g.ellipse(0, cy, rx, ry, 0, 0, 7);
    g.fill();
    g.restore();
  }
}

function flower(g: G, t: string, x: number, y: number, R: number, rot: number, C: Pal, now: number) {
  if (t === "rose") return rose(g, x, y, R, rot, C);
  const r = R, br = 1 + 0.05 * Math.sin(now / 500 + x);
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(br, br);
  if (t === "daisy") {
    g.fillStyle = C.a1;
    petals(g, 12, r * 0.17, r * 0.42, -r * 0.62, 0, now / 7000);
    g.fillStyle = C.a2;
    g.beginPath();
    g.arc(0, 0, r * 0.28, 0, 7);
    g.fill();
  } else if (t === "aster") {
    g.fillStyle = C.a3;
    petals(g, 20, r * 0.08, r * 0.42, -r * 0.58);
    g.fillStyle = C.a2;
    petals(g, 14, r * 0.07, r * 0.25, -r * 0.3, 0.2);
    g.fillStyle = C.a1;
    g.beginPath();
    g.arc(0, 0, r * 0.13, 0, 7);
    g.fill();
  } else if (t === "tulip") {
    g.fillStyle = C.a2;
    [-1, 1].forEach((s) => {
      g.beginPath();
      g.moveTo(0, r * 0.7);
      g.quadraticCurveTo(s * r * 0.8, r * 0.2, s * r * 0.5, -r * 0.85);
      g.quadraticCurveTo(s * r * 0.1, -r * 0.2, 0, r * 0.7);
      g.fill();
    });
    g.fillStyle = C.a1;
    g.beginPath();
    g.moveTo(0, r * 0.7);
    g.quadraticCurveTo(-r * 0.45, 0, 0, -r);
    g.quadraticCurveTo(r * 0.45, 0, 0, r * 0.7);
    g.fill();
  } else {
    g.strokeStyle = C.stem;
    g.lineWidth = Math.max(1, r * 0.05);
    g.beginPath();
    g.arc(0, r * 0.2, r * 0.7, Math.PI * 1.15, Math.PI * 1.85);
    g.stroke();
    g.fillStyle = C.a3;
    [-1, 0, 1].forEach((j) => {
      g.save();
      g.translate(j * r * 0.5, -r * 0.25 + Math.abs(j) * r * 0.3);
      g.rotate(j * 0.5 + Math.sin(now / 400 + j) * 0.15);
      g.beginPath();
      g.moveTo(-r * 0.1, 0);
      g.quadraticCurveTo(-r * 0.3, r * 0.5, -r * 0.42, r * 0.62);
      g.quadraticCurveTo(0, r * 0.82, r * 0.42, r * 0.62);
      g.quadraticCurveTo(r * 0.3, r * 0.5, r * 0.1, 0);
      g.fill();
      g.restore();
    });
  }
  g.restore();
}

// bud growth: a closed bud pulses at the stem tip, then slowly unfurls
function bloom(g: G, t: string, x: number, y: number, R: number, rot: number, a: number, C: Pal, now: number) {
  if (a <= 0) return;
  const BUD = 500;
  if (a < BUD) {
    const p = 1 + 0.12 * Math.sin(a / 70);
    const col = ({ rose: C.g, daisy: C.a1, tulip: C.a2, aster: C.a3, bell: C.a3 } as Record<string, string>)[t];
    g.save();
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(x, y, R * 0.16 * p, R * 0.26 * p, rot, 0, 7);
    g.fill();
    g.restore();
    return;
  }
  const e = sm((a - BUD) / 1500);
  g.save();
  g.translate(x, y);
  g.scale(0.2 + 0.8 * e, 0.5 + 0.5 * e);
  flower(g, t, 0, 0, R, rot, C, now);
  g.restore();
}

function leaf(g: G, x: number, y: number, a: number, L: number, C: Pal) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.fillStyle = C.stem;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(L * 0.5, -L * 0.28, L, 0);
  g.quadraticCurveTo(L * 0.5, L * 0.28, 0, 0);
  g.fill();
  g.restore();
}

function butterfly(g: G, x: number, y: number, s: number, ang: number, open: number, wing: string, C: Pal) {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  for (const side of [-1, 1]) {
    g.save();
    g.scale(side * (0.15 + 0.85 * open), 1); // true mirror of both wings
    g.fillStyle = wing;
    g.beginPath();
    g.ellipse(0.42 * s, -0.3 * s, 0.5 * s, 0.34 * s, -0.55, 0, 7);
    g.fill();
    g.beginPath();
    g.ellipse(0.36 * s, 0.3 * s, 0.34 * s, 0.28 * s, 0.5, 0, 7);
    g.fill();
    g.restore();
  }
  g.fillStyle = C.stem;
  g.strokeStyle = C.stem;
  g.beginPath();
  g.ellipse(0, 0, 0.07 * s, 0.46 * s, 0, 0, 7);
  g.fill();
  g.lineWidth = Math.max(1, s * 0.05);
  g.beginPath();
  g.moveTo(0, -0.4 * s);
  g.lineTo(-0.22 * s, -0.85 * s);
  g.moveTo(0, -0.4 * s);
  g.lineTo(0.22 * s, -0.85 * s);
  g.stroke();
  g.restore();
}

export default function TypeGarden({ text, accent, isDark }: Props) {
  const cv = useRef<HTMLCanvasElement>(null);
  const inp = useRef<HTMLInputElement>(null);
  const palRef = useRef<Pal>(palette(isDark, accent));
  palRef.current = palette(isDark, accent);
  const api = useRef<{ add: (c: string) => void; wither: () => void; clear: () => void; fly: (x: number, y: number) => void } | null>(null);

  useEffect(() => {
    const canvas = cv.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L: Letter[] = [], bf: Fly[] = [];
    let W = 0, H = 0, S = 48, id = 1, dpr = 1, raf = 0, tips: number[][] = [];
    let wind = { t0: -1e9, dir: 1, k: 1 };
    const timers: ReturnType<typeof setTimeout>[] = [];
    let gustT: ReturnType<typeof setTimeout> | undefined;
    let flyI: ReturnType<typeof setInterval> | undefined;
    const fam = getComputedStyle(canvas).fontFamily;

    const mw = (c: string) => {
      g.font = `400 100px ${fam}`;
      return g.measureText(c).width / 100;
    };
    const lay = () => {
      const live = L.filter((l) => !l.dead);
      const units = live.reduce((s, l) => s + mw(l.ch), 0);
      S = Math.min(W < 640 ? 44 : 68, (W - 14) / Math.max(units, 1));
      let x = 6;
      live.forEach((l) => {
        l.w = mw(l.ch) * S;
        l.tx = x + l.w / 2;
        x += l.w;
        if (Number.isNaN(l.x)) l.x = l.tx;
      });
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width) return;
      dpr = window.devicePixelRatio || 1;
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      lay();
    };

    const add = (ch: string) => {
      const now = performance.now();
      if (L.filter((l) => !l.dead).length >= 24) return;
      if (ch === " ") {
        L.push({ ch, b: now, id: id++, els: [], x: NaN, tx: 0, w: 0 });
        lay();
        return;
      }
      const r = rng(Math.floor(Math.random() * 1e9));
      const w = mw(ch), els: Stem[] = [];
      const n = 1 + (r() < 0.5 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const P: Pt[] = [], len = 0.7 + r() * 0.7, lean = (r() - 0.5) * 0.7, wob = 0.25 + r() * 0.35, ph = r() * 6;
        let px = (r() - 0.5) * w * 0.6, py = -0.1 - r() * 0.25;
        for (let k = 0; k <= 24; k++) {
          const u = k / 24, a = -Math.PI / 2 + lean * u + wob * Math.sin(u * Math.PI + ph) * Math.min(1, u * 3);
          P.push([px, py]);
          px += (Math.cos(a) * len) / 24;
          py += (Math.sin(a) * len) / 24;
        }
        const lv: Leaf[] = [];
        for (let j = 0; j < 2; j++) lv.push({ u: 0.3 + r() * 0.5, s: r() < 0.5 ? -1 : 1, L: 0.12 + r() * 0.1 });
        els.push({
          P, d0: 60 + i * 140, dur: len * 700, lv, rot: r() - 0.5, R: 0.17 + r() * 0.12,
          tip: r() < 0.85 ? TYPES[Math.floor(r() * TYPES.length)] : "leaf",
        });
      }
      L.push({ ch, b: now, id: id++, els, x: NaN, tx: 0, w: 0 });
      lay();
    };
    const wither = () => {
      const a = L.filter((l) => !l.dead);
      if (a.length) a[a.length - 1].dead = performance.now();
      lay();
    };
    const clear = () => {
      L.length = 0;
      lay();
    };
    const fly = (cx: number) => {
      if (reduce || bf.length >= 4) return;
      const left = cx < W / 2;
      bf.push({ x: left ? -30 : W + 30, y: H * 0.3, sx: cx, a: 0, t0: performance.now(), pick: Math.floor(Math.random() * 9) });
    };
    api.current = { add, wither, clear, fly: (x) => fly(x) };

    const windAt = (x: number, now: number) => {
      if (reduce) return 0;
      const u = (now - wind.t0) / 5200;
      const idle = 0.04 * Math.sin(now / 2100 + x * 0.01) + 0.02 * Math.sin(now / 900 + x * 0.025);
      if (u < 0 || u > 1.4) return idle;
      const fx = wind.dir > 0 ? -300 + u * (W + 600) : W + 300 - u * (W + 600), d = x - fx;
      return idle + Math.exp((-d * d) / 90000) * 0.26 * wind.k * wind.dir;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!W) return;
      const C = palRef.current;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      tips = [];
      for (let i = L.length - 1; i >= 0; i--) if (L[i].dead && now - (L[i].dead as number) > 300) L.splice(i, 1);
      L.forEach((l) => { if (!l.dead) l.x += (l.tx - l.x) * 0.2; });
      const y0 = H - 16;

      const layer = (n: 0 | 1) => {
        L.forEach((l) => {
          if (l.ch === " ") return;
          const kd = l.dead ? 1 - eo((now - l.dead) / 260) : 1, age = now - l.b;
          g.globalAlpha = kd;
          l.els.forEach((e) => {
            const fr = eo((age - e.d0) / e.dur) * kd;
            const pts = e.P.map((p): Pt => {
              const h = -p[1];
              return [l.x + p[0] * S + windAt(l.x, now) * S * h * h * 0.6, y0 + p[1] * S];
            });
            // bend the stem inward if its flower would cross a canvas edge
            const edge = e.R * S * 1.2 + 2, tipX = pts[24][0];
            const shift = Math.max(edge - tipX, 0) + Math.min(W - edge - tipX, 0);
            if (shift) pts.forEach((p, k) => { p[0] += shift * (k / 24); });
            if (n === 0 && fr > 0) {
              g.strokeStyle = C.stem;
              g.lineWidth = S * 0.022;
              g.lineCap = "round";
              g.beginPath();
              const m = Math.max(1, Math.floor(fr * 24));
              for (let k = 0; k <= m; k++) {
                if (k) g.lineTo(pts[k][0], pts[k][1]);
                else g.moveTo(pts[0][0], pts[0][1]);
              }
              g.stroke();
              e.lv.forEach((v) => {
                if (fr <= v.u) return;
                const k = Math.round(v.u * 24), q = pts[k], q2 = pts[k + 1] || q;
                leaf(g, q[0], q[1], Math.atan2(q2[1] - q[1], q2[0] - q[0]) + v.s * 0.9, v.L * S, C);
              });
            }
            if (n === 1 && fr > 0.85) {
              const q = pts[24], a = age - e.d0 - e.dur * 0.85;
              if (e.tip !== "leaf") {
                bloom(g, e.tip, q[0], q[1], e.R * S * kd, e.rot + Math.sin(now / 900 + l.id) * 0.06 + windAt(l.x, now) * 0.9, a, C, now);
                if (!l.dead && a > 1000) tips.push([q[0], q[1], e.R * S]);
              } else leaf(g, q[0], q[1], -Math.PI / 2 + e.rot, 0.2 * S, C);
            }
          });
          g.globalAlpha = 1;
        });
      };

      layer(0);
      g.font = `400 ${S}px ${fam}`;
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      L.forEach((l) => {
        if (l.ch === " ") return;
        g.globalAlpha = l.dead ? 1 - eo((now - l.dead) / 260) : 1;
        g.fillStyle = C.tx;
        g.fillText(l.ch, l.x, y0);
      });
      g.globalAlpha = 1;
      layer(1);

      const last = L.filter((l) => !l.dead).pop();
      if (Math.floor(now / 450) % 2 === 0) {
        g.fillStyle = C.g;
        g.fillRect((last ? last.tx + last.w / 2 : 6) + 3, y0 - S * 0.78, 2, S * 0.95);
      }

      for (let i = bf.length - 1; i >= 0; i--) {
        const f = bf[i], t = (now - f.t0) / 1000;
        let tx: number, ty: number;
        if (t < 5 && tips.length) {
          const p = tips[f.pick % tips.length];
          tx = p[0];
          ty = p[1] - p[2] * 0.5;
        } else {
          tx = f.sx < W / 2 ? -60 : W + 60;
          ty = -40;
        }
        const dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy), sit = d < 6 && t < 5;
        if (!sit) {
          const sp = Math.min(5, 0.5 + d * 0.05);
          f.x += (dx / (d || 1)) * sp + Math.sin(t * 7) * 0.7 + windAt(f.x, now) * 4;
          f.y += (dy / (d || 1)) * sp + Math.cos(t * 9) * 0.7;
          f.a += ((dx > 0 ? 0.3 : -0.3) - f.a) * 0.1;
        } else {
          f.x += (tx - f.x) * 0.3;
          f.y += (ty - f.y) * 0.3;
          f.a *= 0.85;
        }
        const open = sit ? 0.25 + 0.3 * Math.abs(Math.sin(t * 3)) : Math.abs(Math.cos(t * 16));
        butterfly(g, f.x, f.y, Math.max(12, S * 0.1), f.a, open, [C.a1, C.a2, C.a3, C.g][f.pick % 4], C);
        if (t > 9 || (t > 5 && (f.x < -70 || f.x > W + 70 || f.y < -50))) bf.splice(i, 1);
      }
    };

    // random, rare, slow gusts — never on a fixed rhythm
    const nextGust = () => {
      gustT = setTimeout(() => {
        wind = { t0: performance.now(), dir: Math.random() < 0.5 ? 1 : -1, k: 0.6 + Math.random() * 0.9 };
        nextGust();
      }, 12000 + Math.random() * Math.random() * 40000);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(frame);
    if (!reduce) {
      nextGust();
      flyI = setInterval(() => { if (tips.length && bf.length < 2) fly(Math.random() * W); }, 7000);
    }

    // intro: type the name once, like the old typewriter
    let i = 0;
    timers.push(
      setTimeout(() => {
        const iv = setInterval(() => {
          add(text[i++]);
          if (i >= text.length) {
            clearInterval(iv);
          }
        }, 90);
        timers.push(iv as unknown as ReturnType<typeof setTimeout>);
      }, 500),
    );

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
      if (gustT) clearTimeout(gustT);
      if (flyI) clearInterval(flyI);
      api.current = null;
    };
  }, [text]);

  return (
    <div className="relative mb-4">
      <div
        className="relative h-[190px] sm:h-[250px] cursor-text select-none"
        aria-hidden="true"
        onPointerDown={(e) => {
          e.preventDefault(); // keeps the browser from taking focus back off the input
          inp.current?.focus({ preventScroll: true });
          const r = e.currentTarget.getBoundingClientRect();
          api.current?.fly(e.clientX - r.left, e.clientY - r.top);
        }}
      >
        <canvas ref={cv} className="absolute inset-0 w-full h-full" />
      </div>
      <input
        ref={inp}
        aria-label="Type to grow the garden. Backspace withers, enter clears."
        className="absolute opacity-0 pointer-events-none"
        style={{ width: 1, height: 1, fontSize: 16 }}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        onFocus={(e) => { e.currentTarget.value = SENT; }}
        onKeyDown={(e) => {
          if (e.metaKey || e.ctrlKey || e.altKey || !api.current) return;
          if (e.key === "Backspace") { e.preventDefault(); api.current.wither(); }
          else if (e.key === "Enter") { e.preventDefault(); api.current.clear(); }
          else if (e.key.length === 1) { e.preventDefault(); api.current.add(e.key); }
        }}
        onInput={(e) => {
          // phone keyboards skip key events: read what they wrote into the field
          const ev = e.nativeEvent as InputEvent;
          if (ev.inputType === "deleteContentBackward") api.current?.wither();
          else if (ev.data) for (const ch of ev.data) api.current?.add(ch);
          e.currentTarget.value = SENT;
        }}
      />
    </div>
  );
}