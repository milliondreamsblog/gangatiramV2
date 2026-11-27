import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ArticleLayout } from "@/components/shared/ArticleLayout";
import { Prose } from "@/components/ui/Prose";
import { allPostSummaries, getPost } from "@/content/blogPosts";
import { getCaseStudy } from "@/content/caseStudies";
import { bookPrice } from "@/content/book";

// Every post is prerendered; an unknown slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allPostSummaries.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: "Journal" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, images: post.cover ? [post.cover] : undefined },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const study = post.caseStudy ? getCaseStudy(post.caseStudy) : undefined;

  return (
    <PageShell>
      <main className="flex-1 bg-white">
        <ArticleLayout
          pills={post.tags}
          title={post.title}
          splitOn=": "
          meta={
            <p className="flex flex-wrap items-center gap-2 text-base leading-none tracking-[-0.01em] text-black/55">
              <Link href="/blogs" className="text-black underline-offset-4 hover:underline">
                Journal
              </Link>
              <span aria-hidden className="size-1 rounded-full bg-black/30" />
              <span>{post.date}</span>
              <span aria-hidden className="size-1 rounded-full bg-black/30" />
              <span>{post.readTime}</span>
            </p>
          }
          cover={
            post.cover && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#121212] sm:aspect-[21/9]">
                <Image
                  src={post.cover}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1440px) 1360px, 100vw"
                  className="photo-grade object-cover object-[50%_62%]"
                />
                {post.coverNote && (
                  <span className="absolute right-3 top-2.5 text-[11px] tracking-[0.02em] text-white/70">
                    {post.coverNote}
                  </span>
                )}
              </div>
            )
          }
          toc={post.toc}
          sidebar={
            <aside>
              <div className="flex flex-col gap-5 lg:sticky lg:top-24">
                {study && (
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="group rounded-lg border border-[#dcdde0] p-5 transition-colors hover:bg-[#fafafa]"
                  >
                    <p className="text-xs uppercase tracking-[0.14em] text-black/45">Case study</p>
                    <p className="mt-2 text-lg font-medium leading-[1.3] tracking-[-0.01em]">
                      {study.titleLead} <span className="text-black/50">{study.titleTail}</span>
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                      Read it <ArrowUpRight size={15} />
                    </span>
                  </Link>
                )}
                <Link
                  href="/buy"
                  className="group overflow-hidden rounded-lg border border-[#dcdde0] transition-colors hover:bg-[#fafafa]"
                >
                  <div className="relative aspect-[4/3] bg-[#d6d0c3]">
                    <Image
                      src="/book/gallery/standing.jpg"
                      alt="Ganga Tiram, the book, standing on an ochre stool"
                      fill
                      sizes="(min-width: 1024px) 280px, 100vw"
                      className="object-cover object-[50%_45%]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-lg font-medium leading-[1.3] tracking-[-0.01em]">
                      The whole river, 75 places, in one book
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">
                      Get it for {bookPrice} <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </div>
            </aside>
          }
        >
          <Prose html={post.bodyHtml} className="max-w-[720px] [&_ol]:pl-5" />
        </ArticleLayout>
      </main>
    </PageShell>
  );
}
