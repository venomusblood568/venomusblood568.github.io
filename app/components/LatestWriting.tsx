import Link from "next/link";
import { slugify } from "../lib/slugify";
import postsData from "../blog/posts.json";

type Post = {
  title: string;
  date: string; // YYYY-MM-DD, same as the frontmatter
  readTime: string;
  tags?: string[];
};

const posts: Post[] = postsData;

// ISO dates sort correctly as plain strings, newest first
const latest = [...posts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 3);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// Decorative commit-style hash, stable for a given slug
const shortHash = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
};

export default function LatestWriting({
  isDark,
  accent,
}: {
  isDark: boolean;
  accent: string;
}) {
  const textTitle = isDark ? "#d1d5db" : "#374151";
  const textMid = isDark ? "#9ca3af" : "#6b7280";
  const hashColor = isDark ? "#fbbf24" : "#b45309";
  const line = isDark ? "#14532d" : "#bbf7d0";

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-[10px] tracking-[0.25em]" style={{ color: accent }}>
          {"// LATEST WRITING"}
        </p>
        <Link
          href="/blog"
          className="text-xs hover:opacity-75 transition-opacity"
          style={{ color: accent }}
        >
          all posts →
        </Link>
      </div>

      <p className="text-[13px] mb-4" style={{ color: textMid }}>
        $ git log --blog -{latest.length}
      </p>

      <ol className="flex flex-col">
        {latest.map((post, idx) => {
          const slug = slugify(post.title);
          const isHead = idx === 0;
          const isLast = idx === latest.length - 1;

          return (
            <li key={slug}>
              <Link href={`/blog/${slug}`} className="flex gap-4 group">
                <span
                  className="flex flex-col items-center w-3 flex-shrink-0"
                  aria-hidden="true"
                >
                  <span
                    className="mt-1 w-2.5 h-2.5 rounded-full border-2 flex-shrink-0"
                    style={{
                      borderColor: accent,
                      backgroundColor: isHead ? accent : "transparent",
                    }}
                  />
                  {!isLast && (
                    <span
                      className="flex-1 w-px mt-1"
                      style={{ backgroundColor: line }}
                    />
                  )}
                </span>

                <span
                  className={`flex flex-col gap-1.5 min-w-0 ${isLast ? "" : "pb-5"}`}
                >
                  <span className="text-xs" style={{ color: hashColor }}>
                    <span aria-hidden="true">{shortHash(slug)}</span>
                    {isHead && (
                      <span style={{ color: accent }}>
                        {" "}
                        (HEAD → {post.tags?.[0] ?? "main"})
                      </span>
                    )}
                  </span>
                  <span
                    className="text-sm group-hover:underline underline-offset-4"
                    style={{ color: textTitle }}
                  >
                    {post.title}
                  </span>
                  <span className="text-xs" style={{ color: textMid }}>
                    <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                    {post.readTime}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}