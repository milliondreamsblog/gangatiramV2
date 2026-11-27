import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/caseStudies";

/**
 * CaseStudyCard — the Bricx listing card (app/case-studies/_sections there):
 * tag pills and a two-tone title on the left, the cover on the right. Stacks
 * on phones, where the whole card is the tap target.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group relative flex flex-col justify-between gap-6 rounded-lg border border-[#DCDDE0] bg-white p-4 transition-colors hover:border-black/[0.12] hover:bg-[#f4f4f5] md:p-7 lg:h-[495px] lg:flex-row lg:items-stretch lg:gap-10"
    >
      <div className="flex flex-col justify-end gap-8 lg:w-full lg:flex-1">
        <div className="flex items-end justify-between gap-4">
          <div className="flex w-full flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {study.tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex h-7 items-center rounded-full bg-[#fafafa] px-3 text-sm tracking-[-0.01em] text-black"
                >
                  {t}
                </span>
              ))}
            </div>
            <h2 className="max-w-[540px] text-[clamp(1.75rem,2.6vw,40px)] leading-[1.2] tracking-[-0.04em] text-[#070707]">
              {study.titleLead}
              <br />
              <span className="text-[#070707]/60">{study.titleTail}</span>
            </h2>
            <p className="max-w-[480px] text-[15px] leading-[1.55] text-black/55">{study.summary}</p>
          </div>

          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-black/[0.04] text-black transition-colors group-hover:bg-black/[0.09]">
            <ArrowUpRight size={22} strokeWidth={1.75} />
          </span>
        </div>
      </div>

      <div className="relative aspect-[674/436] w-full overflow-hidden rounded-lg bg-[#1a120b] lg:aspect-auto lg:max-w-[700px] lg:flex-1">
        <Image
          src={study.cover}
          alt={study.coverAlt}
          fill
          sizes="(min-width: 1024px) 700px, 100vw"
          className="photo-grade object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: study.focus }}
        />
        {study.coverNote && (
          <span className="absolute right-3 top-2.5 text-[11px] tracking-[0.02em] text-white/70">
            {study.coverNote}
          </span>
        )}
      </div>
    </Link>
  );
}
