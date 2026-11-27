import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown } from "@/content/markdown";
import { normalizeReadTime } from "@/content/normalize";
import type { BlogPost, BlogSummary } from "@/content/blog";

/**
 * Journal posts, read from content/blog/*.md. Every route that uses this is
 * prerendered, so the files are read once at build time.
 */

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function isoOf(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).slice(0, 10);
}

/** "2026-11-27" -> "27 Nov 2026", read as UTC so the day never shifts. */
function displayDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function loadAll(): BlogPost[] {
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  const list = files.map<BlogPost>((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
    const { html, toc } = renderMarkdown(content);
    const iso = isoOf(data.date);
    return {
      slug: String(data.slug),
      title: String(data.title),
      excerpt: String(data.excerpt ?? ""),
      cover: String(data.cover ?? ""),
      coverAlt: String(data.coverAlt ?? ""),
      coverNote: String(data.coverNote ?? ""),
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      isoDate: iso,
      date: displayDate(iso),
      readTime: normalizeReadTime(String(data.readTime ?? ""), content.split(/\s+/).filter(Boolean).length),
      draft: Boolean(data.draft),
      bodyHtml: html,
      toc,
      caseStudy: String(data.caseStudy ?? ""),
    };
  });
  return list.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

const allPosts = loadAll();

function toSummary(p: BlogPost): BlogSummary {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { bodyHtml, toc, caseStudy, ...summary } = p;
  return summary;
}

/** Every post including drafts: what generateStaticParams prerenders. */
export const allPostSummaries: BlogSummary[] = allPosts.map(toSummary);

/** Published posts only: what the listing and sitemap show. */
export const postSummaries: BlogSummary[] = allPostSummaries.filter((p) => !p.draft);

export function getPost(slug: string): BlogPost | undefined {
  return allPosts.find((p) => p.slug === slug);
}
