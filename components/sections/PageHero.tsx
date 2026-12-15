"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Navbar } from "@/components/sections/Navbar";
import { HeroCtas } from "@/components/sections/HeroCtas";
import { LiveClock } from "@/components/LiveClock";
import { clockCities } from "@/content/site";
import { cn } from "@/lib/utils";
import heroBg from "@/public/hero/hero-bg.png";

const subscribeToHydration = () => () => {};

type PageHeroProps =
  | { variant: "home" }
  | {
      variant: "photo";
      image: string;
      /** Focal point for the crop, e.g. `object-[50%_70%]`. */
      imageClassName?: string;
      /** Small corner label, e.g. "Illustration" for non-documentary art. */
      imageNote?: string;
      /** `split` puts the headline at the top and the CTAs at the bottom below
       *  lg, keeping a subject in the middle of the image clear. */
      layout?: "stack" | "split";
      eyebrow: string;
      headline: string;
      cta?: { label: string; href: string };
    }
  | {
      variant: "light";
      eyebrow: React.ReactNode;
      headline: React.ReactNode;
      headlineClassName?: string;
      subheadline?: string;
    };

export function PageHero(props: PageHeroProps) {
  if (props.variant === "home") return <HomeHero />;
  if (props.variant === "photo") return <PhotoHero {...props} />;
  return <LightHero {...props} />;
}

function LightHero({
  eyebrow,
  headline,
  headlineClassName,
  subheadline,
}: {
  eyebrow: React.ReactNode;
  headline: React.ReactNode;
  headlineClassName?: string;
  subheadline?: string;
}) {
  return (
    <section className="bg-white px-5 pb-10 pt-12 md:px-10 md:pb-10 md:pt-20">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="flex flex-col items-start gap-5 md:flex-1">
          {eyebrow}
          <h1
            className={cn(
              "text-[clamp(2.25rem,3.6vw,52px)] leading-[1.08] tracking-[-0.04em] text-ink-strong",
              headlineClassName,
            )}
          >
            {headline}
          </h1>
          {subheadline && (
            <p className="max-w-[560px] text-lg leading-[1.45] tracking-[-0.01em] text-black/55">
              {subheadline}
            </p>
          )}
        </div>

        <HeroCtas variant="light" />
      </div>
    </section>
  );
}

function PhotoHero({
  image,
  imageClassName,
  imageNote,
  layout = "stack",
  eyebrow,
  headline,
  cta,
}: {
  image: string;
  imageClassName?: string;
  imageNote?: string;
  layout?: "stack" | "split";
  eyebrow: string;
  headline: string;
  cta?: { label: string; href: string };
}) {
  const split = layout === "split";
  return (
    <section className="relative aspect-[1440/900] max-h-svh min-h-[560px] w-full overflow-hidden bg-black">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className={cn("photo-grade object-cover", imageClassName)}
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10",
          split && "max-lg:bg-gradient-to-b max-lg:from-black/60 max-lg:via-black/5 max-lg:to-black/40",
        )}
      />
      {imageNote && (
        <span className="absolute bottom-3 right-4 text-[11px] tracking-[0.02em] text-white/60 md:right-10">
          {imageNote}
        </span>
      )}

      <div className={cn("absolute inset-x-0 bottom-0", split && "top-0 lg:top-auto")}>
        <div
          className={cn(
            "mx-auto w-full max-w-[1800px] px-5 pb-12 md:px-10 md:pb-16",
            split && "flex h-full flex-col pt-24 lg:block lg:h-auto lg:pt-0",
          )}
        >
          <div className={cn("max-w-[780px]", split && "flex grow flex-col justify-between lg:block")}>
            <div>
              <span className="inline-flex items-center rounded-full bg-black px-3 py-1.5 text-sm tracking-[-0.01em] text-white">
                {eyebrow}
              </span>
              <h1 className="mt-6 text-[clamp(2.25rem,4.7vw,58px)] font-normal leading-[1.02] tracking-[-0.02em] text-white">
                {headline}
              </h1>
            </div>
            <HeroCtas variant="photo" secondary={cta} />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const reduced = hydrated && Boolean(prefersReduced);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[max(100svh,40rem)] flex-col overflow-hidden text-white md:min-h-svh"
    >
      {/* Background (parallax layer) */}
      <motion.div className="absolute inset-0" style={reduced ? undefined : { y }}>
        <Image
          src={heroBg}
          alt="The Ganga at dusk, lamps on her banks"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className={cn("photo-grade object-cover object-bottom", !reduced && "scale-[1.24]")}
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-black/15" />

      <Navbar />

      {/* Bottom content */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[1800px] flex-col gap-8 px-5 pb-5 md:gap-10 md:px-10 md:pb-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 md:flex-row md:items-end">
          {/* Left: rating + headline */}
          <div className="flex flex-col items-start gap-5">
            <div className="flex h-7 items-center rounded-full bg-black/15 px-3 backdrop-blur-sm">
              <span className="text-sm tracking-[-0.01em]">220 pages · 75 photographs · 75 places</span>
            </div>
            <h1 className="max-w-[820px] text-[clamp(2.25rem,10.25vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.02em] md:text-[clamp(2.5rem,6vw,72px)]">
              2,525 Kilometers{" "}
              <br className="hidden md:block" />
              of Heritage
            </h1>
          </div>

          {/* Right: CTAs */}
          <HeroCtas variant="home" secondary={{ label: "Gangasagar Mela", href: "/gangasagar" }} />
        </div>

        {/* Divider + city clocks */}
        <div className="flex flex-col gap-6">
          <div className="h-px w-full bg-white/30" />
          <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[-0.02em] sm:text-xs">
            {clockCities.map((c, i) => (
              <div key={c.city} className={cn("whitespace-nowrap", i === 1 && "text-right")}>
                <span className="mr-2 sm:mr-4 md:mr-6">{c.label}</span>
                <LiveClock timeZone={c.timeZone} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
