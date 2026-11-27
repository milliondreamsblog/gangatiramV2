import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { DiyaCard } from "@/components/sections/lamp/DiyaCard";
import { CheckoutSteps } from "./_sections/CheckoutSteps";
import { brief, facts, hero, lessons, outcomes, pieces, statuses, timeline } from "./copy";

export const metadata: Metadata = {
  title: "Dev Deepawali 2026: a ₹10 diya, booked from a poster",
  description:
    "How Ganga Tiram built the Dev Deepawali offering: a ₹10 diya with your name on the ghats of Kashi, booked from a phone by UPI with no payment gateway.",
  alternates: { canonical: "/case-studies/dev-deepawali" },
  openGraph: { images: ["/share/diya/diya-post.png"] },
};

/**
 * Dev Deepawali 2026 case study. Section order follows the Bricx case
 * studies: hero, project facts, brief, what was built, the flow in detail,
 * then decisions, results and lessons.
 */
export default function DevDeepawaliCaseStudy() {
  return (
    <PageShell>
      <main className="flex-1 bg-white">
        {/* Hero */}
        <section className="px-5 pb-10 pt-12 md:px-10 md:pt-20">
          <Container padded={false}>
            <div className="flex flex-wrap gap-2">
              {hero.tags.map((t) => (
                <span key={t} className="inline-flex h-7 items-center rounded-full bg-[#fafafa] px-3 text-sm tracking-[-0.01em]">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="mt-5 max-w-[1000px] text-[clamp(2.25rem,5vw,58px)] font-normal leading-[1.08] tracking-[-0.04em]">
              {hero.titleLead} <span className="text-black/45">{hero.titleTail}</span>
            </h1>
            <p className="mt-6 max-w-[680px] text-lg leading-[1.55] tracking-[-0.01em] text-black/60">{hero.intro}</p>
          </Container>
        </section>

        <section className="px-5 md:px-10">
          <Container padded={false}>
            <div className="flex items-center justify-center gap-4 overflow-hidden rounded-3xl bg-[#1a120b] px-5 py-8 sm:gap-6 md:gap-10 md:py-14">
              <Image
                src="/share/diya/diya-post.png"
                alt="The Dev Deepawali poster: “Some names live in our hearts. Let them glow in Kashi.”, with the ₹10 offering and a QR code to gangatiram.in/diya"
                width={1080}
                height={1350}
                priority
                sizes="(min-width: 768px) 360px, 60vw"
                className="h-auto w-[58%] max-w-[360px] rounded-lg shadow-2xl sm:w-[40%]"
              />
              <Image
                src="/event/steps/step-1.png"
                alt="The /diya checkout on a phone: the name field and the ₹10 total"
                width={660}
                height={1320}
                sizes="(min-width: 768px) 220px, 34vw"
                className="h-auto w-[34%] max-w-[220px] sm:w-[24%]"
              />
              <Image
                src="/event/steps/step-6.png"
                alt="The /diya confirmation screen: your offering is with us"
                width={660}
                height={1320}
                sizes="220px"
                className="hidden h-auto w-[24%] max-w-[220px] sm:block"
              />
            </div>
          </Container>
        </section>

        {/* Facts */}
        <section className="px-5 py-12 md:px-10 md:py-16">
          <Container padded={false}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-black/10 py-8 md:grid-cols-5">
              {facts.map((f) => (
                <div key={f.label} className="min-w-0">
                  <dt className="text-xs uppercase tracking-[0.14em] text-black/45">{f.label}</dt>
                  <dd className="mt-2 text-base font-medium tracking-[-0.01em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Brief */}
        <section className="px-5 pb-16 md:px-10 md:pb-24">
          <Container padded={false} className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">The brief</p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,40px)] font-normal leading-[1.15] tracking-[-0.02em]">
                {brief.lead}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {brief.constraints.map((c) => (
                <div key={c.title} className="rounded-2xl bg-[#f7f7f7] p-6">
                  <h3 className="text-lg font-medium tracking-[-0.01em]">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-black/60">{c.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* What we built */}
        <section className="px-5 pb-16 md:px-10 md:pb-24">
          <Container padded={false}>
            <h2 className="text-[clamp(1.75rem,3vw,40px)] font-normal leading-[1.1] tracking-[-0.02em]">
              <span className="text-black/40">What we built.</span> Four pieces, one night.
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {pieces.map((p, i) => (
                <div key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-black/10">
                  <PieceVisual index={i} />
                  <div className="p-6 md:p-7">
                    <span className="text-sm text-black/40">0{i + 1}</span>
                    <h3 className="mt-1 text-xl font-medium tracking-[-0.01em]">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-black/60">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <CheckoutSteps />

        {/* Decisions, by date */}
        <section className="px-5 py-16 md:px-10 md:py-24">
          <Container padded={false} className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">Along the way</p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,40px)] font-normal leading-[1.15] tracking-[-0.02em]">
                Five changes in six weeks, <span className="text-black/40">and why each one was made.</span>
              </h2>
            </div>
            <ol className="relative flex flex-col gap-8 border-l border-black/10 pl-6">
              {timeline.map((t) => (
                <li key={t.date} className="relative">
                  <span aria-hidden className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-[#b08d57]" />
                  <p className="text-sm text-black/45">{t.date} 2026</p>
                  <h3 className="mt-1 text-lg font-medium tracking-[-0.01em]">{t.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.65] text-black/60">{t.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {outcomes.length > 0 && (
          <section className="px-5 pb-16 md:px-10 md:pb-24">
            <Container padded={false}>
              <h2 className="text-[clamp(1.75rem,3vw,40px)] font-normal tracking-[-0.02em]">
                <span className="text-black/40">On the night.</span> What it added up to.
              </h2>
              <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                {outcomes.map((o) => (
                  <div key={o.label} className="rounded-2xl bg-[#f7f7f7] p-6">
                    <dt className="text-sm text-black/55">{o.label}</dt>
                    <dd className="mt-2 font-serif text-4xl tracking-tight">{o.value}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>
        )}

        {/* Lessons */}
        <section className="bg-[#f7f7f7] px-5 py-16 md:px-10 md:py-24">
          <Container padded={false}>
            <h2 className="text-center text-[clamp(1.75rem,3vw,40px)] font-normal tracking-[-0.02em]">
              <span className="text-black/40">What we&rsquo;d keep</span> for the next festival
            </h2>
            <div className="mx-auto mt-12 grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {lessons.map((l, i) => (
                <div key={l.title}>
                  <span className="text-sm text-black/40">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.01em]">{l.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-black/60">{l.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Next */}
        <section className="px-5 py-16 md:px-10 md:py-20">
          <Container padded={false} className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <NextCard
              href="/blogs/dev-deepawali-2026"
              eyebrow="Journal"
              title="Dev Deepawali 2026, the story of the night"
              image="/event/diya-offering.png"
              imageNote="Illustration"
              focus="50% 62%"
            />
            <NextCard
              href="/buy"
              eyebrow="The book · ₹999"
              title="Ganga Tiram: 2,525 km, 75 places, Gomukh to Gangasagar"
              image="/book/gallery/standing.jpg"
              focus="50% 45%"
            />
          </Container>
        </section>
      </main>
    </PageShell>
  );
}

/** The visual above each "what we built" card. */
function PieceVisual({ index }: { index: number }) {
  const frame = "relative aspect-[16/10] overflow-hidden bg-[#f4efe6]";
  if (index === 0) {
    return (
      <div className={frame}>
        <Image
          src="/event/diya-offering.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="photo-grade object-cover object-[50%_62%]"
        />
        <span className="absolute right-3 top-2.5 text-[11px] tracking-[0.02em] text-white/70">Illustration</span>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={`${frame} flex items-center justify-center gap-4 bg-[#1a120b] p-6`}>
        <Image
          src="/share/diya/diya-story.png"
          alt="The vertical poster: “Far from Kashi. Close in spirit.” with the QR code"
          width={1080}
          height={1920}
          sizes="160px"
          className="h-full w-auto rounded-md"
        />
        <Image
          src="/event/steps/step-3.png"
          alt="The /diya pay step: copy the UPI ID or scan the QR"
          width={660}
          height={1320}
          sizes="140px"
          className="h-full w-auto"
        />
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className={`${frame} flex items-center justify-center bg-[linear-gradient(150deg,#ffe8cf_0%,#ffb066_48%,#f97316_100%)] p-4 sm:p-6`}>
        <span className="absolute bottom-2 right-3 text-[11px] tracking-[0.02em] text-black/50">Sample names</span>
        {/* One card on phones; two side by side won't fit the 16:10 frame. */}
        <div className="grid w-full max-w-[260px] grid-cols-1 items-center gap-3 sm:max-w-[520px] sm:grid-cols-[1fr_0.9fr]">
          <div className="min-w-0">
            <DiyaCard name="Ananya Sharma" diyaNo={1} issuedOn="24 NOV 2026" />
          </div>
          <div className="hidden min-w-0 origin-left rotate-[4deg] sm:block">
            <DiyaCard name="Ramesh Iyer" diyaNo={2} issuedOn="24 NOV 2026" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`${frame} flex items-center justify-center p-6`}>
      <ol className="flex w-full max-w-[460px] flex-col gap-2.5">
        {statuses.map((s, i) => (
          <li key={s} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#b08d57]/15 text-xs font-medium text-[#8a6c3f]">
              {i + 1}
            </span>
            <span className="text-[15px] font-medium">{s}</span>
            <span className="ml-auto font-mono text-xs text-black/40">GT{900001 + i}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function NextCard({
  href,
  eyebrow,
  title,
  image,
  imageNote,
  focus,
}: {
  href: string;
  eyebrow: string;
  title: string;
  image: string;
  imageNote?: string;
  focus: string;
}) {
  return (
    <Link href={href} className="group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white md:min-h-[380px] md:p-8">
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="photo-grade object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        style={{ objectPosition: focus }}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      {imageNote && <span className="absolute right-3 top-2.5 text-[11px] tracking-[0.02em] text-white/70">{imageNote}</span>}
      <div className="relative flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-white/70">{eyebrow}</p>
          <p className="mt-2 max-w-[420px] text-2xl font-medium leading-[1.2] tracking-[-0.02em]">{title}</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/15 backdrop-blur-md">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Link>
  );
}
