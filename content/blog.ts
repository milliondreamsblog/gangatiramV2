/**
 * Client-safe journal types. No filesystem access here: client components
 * import this module. Posts are read from content/blog/*.md by
 * content/blogPosts.ts, which only runs at build time.
 *
 * Shapes follow the Bricx site's blog (content/blog.ts there), minus the
 * categories, reviews and authors that a journal of a few posts doesn't need.
 */

export type TocEntry = { text: string; id: string };

/** Listing shape, no body. Safe to pass to client components. */
export type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  /** Short label shown on the cover, e.g. "Illustration". Empty for photos. */
  coverNote: string;
  tags: string[];
  date: string; // display, e.g. "27 Nov 2026"
  isoDate: string; // "2026-11-27", for sorting
  readTime: string; // "6 min read"
  draft: boolean;
};

/** Full article: rendered body and its table of contents. */
export type BlogPost = BlogSummary & {
  bodyHtml: string;
  toc: TocEntry[];
  /** Slug of a related case study (front matter `caseStudy:`), or "". */
  caseStudy: string;
};

/** Pill label, then the h1 as [muted lead, solid tail]. */
export const blogHeading = ["Journal", ["Notes from", "the river"]] as const;
