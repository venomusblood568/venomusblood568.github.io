"use client";

import { useState, useEffect, useRef } from "react";
import Header from "../components/header";
import HexBackground from "../components/Hexbackground";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import GitHubGraph from "../components/GitHubGraph";
import TypeGarden from "../components/TypeGarden";
import LatestWriting from "../components/LatestWriting";
import ExperienceGraph from "../components/ExperienceGraph";

const TECHS = [
  "TypeScript",
  "Python",
  "React.js",
  "Java",
  "JavaScript",
  "Next.js",
  "Node.js",
];

const sectionLabel = (name: string) => `// ${name}`;

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FadeSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const update = () => {
      const dark = html.classList.contains("dark");
      setIsDark(dark);
      document.body.style.backgroundColor = dark ? "#0a0a0a" : "#f9fafb";
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const accent = isDark ? "#4ade80" : "#16a34a";
  const divider = isDark ? "#1f2937" : "#e5e7eb";
  const textPri = isDark ? "#f0f0f0" : "#111827";
  const textMid = isDark ? "#9ca3af" : "#6b7280";

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <HexBackground accentColor={accent} isDark={isDark} />

      <div className="relative" style={{ zIndex: 1 }}>
        <Header />

        <main className="flex justify-center px-4 pt-36 pb-24 sm:px-10 md:px-16 lg:px-32">
          <div className="w-full max-w-3xl font-mono">
            {/* ── HERO ── */}
            <section className="mb-16">
              <p
                className="text-sm mb-4 opacity-0 animate-[fadeup_0.4s_ease_0.2s_forwards]"
                style={{ color: accent }}
              >
                $ whoami
              </p>

              <div
                className="text-4xl sm:text-5xl font-normal mb-4 leading-tight"
                style={{ color: textPri }}
              >
                <h1 className="sr-only">Gourav Anand</h1>
                <div aria-hidden="true">
                  <TypeGarden
                    text="Gourav Anand"
                    accent={accent}
                    isDark={isDark}
                  />
                </div>
              </div>

              <p
                className="text-sm mb-5 opacity-0 animate-[fadeup_0.5s_ease_1.8s_forwards]"
                style={{ color: accent }}
              >
                Software Engineer · Builder · Anime Enjoyer · Delhi
              </p>

              <p
                className="text-sm leading-relaxed max-w-lg mb-8 opacity-0 animate-[fadeup_0.5s_ease_2.1s_forwards]"
                style={{ color: textMid }}
              >
                I build cool software, document what I learn, and dive into the
                latest in tech. I&apos;m a software guy at heart — driven to
                contribute to the tech universe. I completed my B.Tech from{" "}
                <a
                  href="https://vit.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: accent }}
                  className="hover:opacity-75 transition-opacity"
                >
                  VIT
                </a>{" "}
                in Electronics and Communication. Explore my{" "}
                <a
                  href="/project"
                  style={{ color: accent }}
                  className="hover:opacity-75 transition-opacity"
                >
                  projects
                </a>{" "}
                here.
              </p>

              <div className="flex gap-3 flex-wrap opacity-0 animate-[fadeup_0.5s_ease_2.4s_forwards]">
                <a
                  href="/project"
                  className="px-5 py-2 text-sm rounded transition-opacity hover:opacity-75"
                  style={{ border: `1px solid ${accent}`, color: accent }}
                >
                  View Projects →
                </a>
                <a
                  href="/resume"
                  className="px-5 py-2 text-sm rounded transition-opacity hover:opacity-75"
                  style={{
                    border: `1px solid ${isDark ? "#374151" : "#d1d5db"}`,
                    color: textMid,
                  }}
                >
                  Resume
                </a>
              </div>
            </section>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── EXPERIENCE ── */}
            <FadeSection>
              <section className="mb-12">
                <p
                  className="text-[10px] tracking-[0.25em] mb-4"
                  style={{ color: accent }}
                >
                  {sectionLabel("EXPERIENCE")}
                </p>

                <ExperienceGraph isDark={isDark} accent={accent} />

                <p
                  className="text-sm mt-8"
                  style={{ color: isDark ? "#4b5563" : "#9ca3af" }}
                >
                  ...and there&apos;s a lot more on the horizon.
                </p>
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── TECHNOLOGIES ── */}
            <FadeSection>
              <section className="mb-12">
                <p
                  className="text-[10px] tracking-[0.25em] mb-4"
                  style={{ color: accent }}
                >
                  {sectionLabel("TECHNOLOGIES")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECHS.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs rounded-full"
                      style={{
                        border: `1px solid ${isDark ? "#2a2a2a" : "#e5e7eb"}`,
                        background: isDark ? "#111" : "#fff",
                        color: isDark ? "#d1d5db" : "#374151",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── RESEARCH ── */}
            <FadeSection>
              <section className="mb-12">
                <p
                  className="text-[10px] tracking-[0.25em] mb-4"
                  style={{ color: accent }}
                >
                  {sectionLabel("RESEARCH")}
                </p>

                <div
                  className="rounded-lg p-5"
                  style={{
                    border: `1px solid ${isDark ? "#064e3b" : "#bbf7d0"}`,
                    background: isDark ? "#022c22" : "#f0fdf4",
                  }}
                >
                  <p
                    className="text-[10px] tracking-[0.2em] mb-2"
                    style={{ color: isDark ? "#6ee7b7" : "#15803d" }}
                  >
                    IEEE XPLORE · 2025
                  </p>
                  <h3
                    className="text-base font-medium mb-3 leading-snug"
                    style={{ color: isDark ? "#f0fdf4" : "#14532d" }}
                  >
                    Autonomous NextG Network Control Using Proximal Policy
                    Optimization
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: textMid }}
                  >
                    This work explores the use of PPO for managing NextG
                    networks, focusing on stabilizing latency and signal
                    strength. The proposed framework dynamically adjusts network
                    parameters to optimize traffic control, ensuring efficient
                    data transmission while maintaining power and latency
                    limits.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/researchPaper"
                      className="px-4 py-1.5 text-xs rounded transition-opacity hover:opacity-80"
                      style={{
                        background: isDark ? "#065f46" : "#16a34a",
                        color: isDark ? "#6ee7b7" : "#fff",
                      }}
                    >
                      Read Paper
                    </a>
                    <a
                      href="https://ieeexplore.ieee.org/document/11136080"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 text-xs rounded transition-opacity hover:opacity-80"
                      style={{
                        border: `1px solid ${isDark ? "#065f46" : "#16a34a"}`,
                        color: isDark ? "#34d399" : "#16a34a",
                      }}
                    >
                      IEEE Xplore →
                    </a>
                  </div>
                </div>
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── LATEST WRITING ── */}
            <FadeSection>
              <section className="mb-12">
                <LatestWriting isDark={isDark} accent={accent} />
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── CONTRIBUTIONS ── */}
            <FadeSection>
              <section className="mb-12">
                <p
                  className="text-[10px] tracking-[0.25em] mb-4"
                  style={{ color: accent }}
                >
                  {sectionLabel("CONTRIBUTIONS")}
                </p>
                <GitHubGraph
                  username="venomusblood568"
                  isDark={isDark}
                  accent={accent}
                />
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── ABOUT ── */}
            <FadeSection>
              <section className="mb-12">
                <p
                  className="text-[10px] tracking-[0.25em] mb-4"
                  style={{ color: accent }}
                >
                  {sectionLabel("ABOUT")}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: textMid }}
                >
                  Outside of building things, I love spending time watching{" "}
                  <a
                    href="https://anilist.co/user/ElysianEchos/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: accent }}
                    className="hover:opacity-75 transition-opacity"
                  >
                    anime
                  </a>{" "}
                  and devlogs (behind-the-scenes game development videos). I
                  enjoy gaming, though I&apos;m not playing much these days.
                  When I&apos;m on the move, you&apos;ll often find me diving
                  into manhwa, manga, or novels.
                </p>
              </section>
            </FadeSection>

            <div
              className="mb-12"
              style={{ borderTop: `1px solid ${divider}` }}
            />

            {/* ── CONTACT ── */}
            <FadeSection>
              <section className="text-center">
                <p className="text-sm mb-1" style={{ color: "#9ca3af" }}>
                  Recently moved to Delhi —
                </p>
                <p className="text-sm mb-8" style={{ color: textMid }}>
                  feel free to reach out for coffee or collaboration.
                </p>

                <hr
                  className="w-10 mx-auto mb-8"
                  style={{ borderColor: isDark ? "#2a2a2a" : "#e5e7eb" }}
                />

                <p
                  className="text-[10px] tracking-[0.25em] uppercase mb-5"
                  style={{ color: isDark ? "#374151" : "#d1d5db" }}
                >
                  Find Me On
                </p>

                <div className="flex justify-center gap-10 mb-10">
                  {[
                    {
                      Icon: FaGithub,
                      label: "GitHub",
                      href: "https://github.com/venomusblood568",
                    },
                    {
                      Icon: FaEnvelope,
                      label: "Email",
                      href: "mailto:gouravanand0354@gmail.com",
                    },
                    {
                      Icon: FaLinkedin,
                      label: "LinkedIn",
                      href: "https://www.linkedin.com/in/gourav-anand-jha/",
                    },
                  ].map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel={
                        href.startsWith("mailto")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="flex flex-col items-center gap-2 group"
                    >
                      <Icon
                        size={22}
                        className="transition-colors duration-200 group-hover:opacity-100"
                        style={{ color: textMid }}
                      />
                      <span
                        className="text-xs transition-colors duration-200"
                        style={{ color: textMid }}
                      >
                        {label}
                      </span>
                    </a>
                  ))}
                </div>

                <p
                  className="text-xs"
                  style={{ color: isDark ? "#1f2937" : "#d1d5db" }}
                >
                  © {new Date().getFullYear()} Gourav Anand — v1.1.0
                </p>
              </section>
            </FadeSection>
          </div>
        </main>
      </div>
    </div>
  );
}