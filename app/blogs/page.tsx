import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogHeading } from "@/content/blog";
import { postSummaries } from "@/content/blogPosts";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes from the Ganga: the festivals, places and people along her 2,525 kilometres, from the team behind the book Ganga Tiram.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return (
    <PageShell>
      <main className="flex-1 bg-white">
        <section className="mx-auto w-full max-w-[1800px] px-5 pb-10 pt-12 md:px-10 md:pt-20">
          <div className="flex flex-col items-start gap-5">
            <p className="flex h-7 items-center rounded-full bg-[#fafafa] px-3 text-sm tracking-[-0.01em] text-black">
              {blogHeading[0]}
            </p>
            <h1 className="text-[clamp(2.75rem,5vw,58px)] font-normal leading-[1.08] tracking-[-0.04em] text-black">
              <span className="text-black/40">{blogHeading[1][0]}</span> {blogHeading[1][1]}
            </h1>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1800px] px-5 pb-16 md:px-10 md:pb-24">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {postSummaries.map((p, i) => (
              <BlogCard key={p.slug} post={p} priority={i < 3} />
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
