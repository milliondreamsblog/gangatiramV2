import { marked } from "marked";
import { gfmHeadingId, getHeadingList, resetHeadings } from "marked-gfm-heading-id";
import type { TocEntry } from "@/content/blog";

marked.use(gfmHeadingId());

const HTML_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};

function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&[a-z]+;/gi, (m) => HTML_ENTITIES[m] ?? m)
    .trim();
}

/** Markdown to HTML, plus the h2 headings as a table of contents. */
export function renderMarkdown(md: string): { html: string; toc: TocEntry[] } {
  resetHeadings();
  const html = marked.parse(md, { async: false }) as string;
  const toc: TocEntry[] = getHeadingList()
    .filter((h) => h.level === 2)
    .map((h) => ({ text: toPlainText(h.text), id: h.id }));
  return { html, toc };
}
