import Image from "next/image";
import Link from "next/link";
import type { BlogSummary } from "@/content/blog";

/** Journal card: cover, title, date and read time. Layout follows the Bricx
 *  site's BlogCard; the cover carries its "Illustration" note when set. */
export function BlogCard({ post, priority = false }: { post: BlogSummary; priority?: boolean }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group flex flex-col rounded-lg border border-[#dcdde0] bg-white p-4 transition-colors duration-300 hover:bg-[#fafafa]"
    >
      <div className="relative aspect-[400/234] overflow-hidden rounded-lg bg-[#121212]">
        {post.cover && (
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="photo-grade object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        {post.coverNote && (
          <span className="absolute right-3 top-2.5 text-[11px] tracking-[0.02em] text-white/70">
            {post.coverNote}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-8 px-1 pb-1 pt-4">
        <div>
          <h3 className="text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#070707]">{post.title}</h3>
          <p className="mt-3 line-clamp-3 text-[15px] leading-[1.55] text-black/55">{post.excerpt}</p>
        </div>
        <p className="flex items-center gap-2 text-sm leading-none tracking-[-0.01em] text-black/55">
          <span>{post.date}</span>
          <span aria-hidden className="size-1 rounded-full bg-black/35" />
          <span>{post.readTime}</span>
        </p>
      </div>
    </Link>
  );
}
