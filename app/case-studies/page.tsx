import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";
import { caseStudies } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How the Ganga Tiram team plans and builds its community work along the river, one project at a time.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <main className="flex-1 bg-white">
        <section className="mx-auto w-full max-w-[1800px] px-5 pb-10 pt-12 md:px-10 md:pt-20">
          <div className="flex flex-col items-start gap-5">
            <p className="flex h-7 items-center rounded-full bg-[#fafafa] px-3 text-sm tracking-[-0.01em] text-black">
              Case studies
            </p>
            <h1 className="max-w-[760px] text-[clamp(2.75rem,5vw,58px)] font-normal leading-[1.08] tracking-[-0.04em] text-black">
              <span className="text-black/40">What we built for the river,</span> and what we learned
            </h1>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1800px] flex-col gap-5 px-5 pb-16 md:px-10 md:pb-24">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </section>
      </main>
    </PageShell>
  );
}
