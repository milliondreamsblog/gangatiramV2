"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, RotateCcw } from "lucide-react";
import {
  bookHeading,
  bookBlurb,
  bookPrice,
  bookShippingNote,
  bookBuyHref,
  bookMissionLine,
  bookFilm,
  bookPhotos,
} from "@/content/book";
import { hoverFeedback } from "@/lib/feedback";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

/**
 * BookCatalogue — the printed book as a product. A stage on the left opens on
 * the turntable film (a WebGL render of the real print files) and swaps to
 * the mockup photographs from the thumbnail row; the offer sits beside it.
 *
 * The stage is 4:3 on phones, where a 16:9 frame leaves the book too small to
 * read, and 16:9 from `sm` up, the film's native frame.
 */

// Index 0 is the film; 1..n are bookPhotos.
const ITEMS = bookPhotos.length + 1;

export function BookCatalogue() {
  const [active, setActive] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const select = (i: number) => {
    // Picking the film again restarts it from the front cover.
    if (i === 0) setReplayKey((k) => k + 1);
    setActive(i);
  };

  return (
    <section id="the-book" className="scroll-mt-20 bg-white px-5 py-16 md:px-10 md:py-24">
      <Container padded={false}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col gap-2 md:mb-12"
        >
          <h2 className="text-3xl font-medium tracking-[-0.02em] md:text-5xl md:leading-[1.05]">
            <span className="text-black/35">{bookHeading[0]} — </span>
            {bookHeading[1]}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14">
          {/* Stage + thumbnails */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="min-w-0"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#d6d0c3] sm:aspect-video">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active === 0 ? `film-${replayKey}` : `photo-${active}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  {active === 0 ? (
                    <BookFilm />
                  ) : (
                    <Image
                      src={bookPhotos[active - 1].src}
                      alt={bookPhotos[active - 1].alt}
                      fill
                      sizes="(min-width: 1800px) 1000px, (min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: bookPhotos[active - 1].position }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              role="group"
              aria-label="Book views"
              className="-mx-5 mt-3 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {Array.from({ length: ITEMS }, (_, i) => {
                const photo = i > 0 ? bookPhotos[i - 1] : null;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => select(i)}
                    onMouseEnter={() => hoverFeedback("service")}
                    aria-pressed={active === i}
                    aria-label={photo ? photo.label : "Turntable film"}
                    className={cn(
                      "relative aspect-[4/3] w-[76px] shrink-0 snap-start overflow-hidden rounded-xl ring-offset-2 transition sm:w-24",
                      active === i ? "ring-2 ring-black" : "opacity-70 hover:opacity-100",
                    )}
                  >
                    <Image
                      src={photo ? photo.src : bookFilm.poster}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                      style={photo ? { objectPosition: photo.position } : undefined}
                    />
                    {!photo && (
                      <span className="absolute inset-0 grid place-items-center bg-black/20 text-white">
                        <Play size={18} fill="currentColor" aria-hidden />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* The offer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="flex flex-col justify-center gap-5"
          >
            <p className="max-w-[520px] text-lg leading-[1.55] tracking-[-0.01em] text-black/70">
              {bookBlurb}
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-black/45">
              220 pages · 75 photographs · 75 places · Gomukh → Gangasagar
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-4">
              <span className="font-serif text-5xl tracking-tight">{bookPrice}</span>
              <a
                href={bookBuyHref}
                onMouseEnter={() => hoverFeedback("cta")}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-black px-7 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
              >
                Buy Now
                <ArrowUpRight size={16} />
              </a>
            </div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-black/45">{bookShippingNote}</p>

            <p className="mt-3 max-w-[460px] border-l-2 border-black/15 pl-4 text-sm leading-relaxed text-black/55">
              {bookMissionLine}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * The turntable film. Plays once when it scrolls into view and holds on the
 * open spread; a replay button appears at the end. With reduced motion it
 * never starts by itself and shows the native controls instead. `preload`
 * stays "none" so phones that never reach the section never fetch it.
 */
const REDUCE = "(prefers-reduced-motion: reduce)";

/** Reduced-motion preference. The server snapshot is `false`, so hydration
 *  matches the server HTML and React re-renders once with the real value. */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCE);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}

function BookFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !video.ended) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <>
      <video
        ref={ref}
        src={bookFilm.src}
        poster={bookFilm.poster}
        aria-label={bookFilm.label}
        muted
        playsInline
        preload="none"
        controls={reduce}
        onEnded={() => setEnded(true)}
        onPlay={() => setEnded(false)}
        className="absolute inset-0 size-full object-cover"
      />
      {ended && !reduce && (
        <button
          type="button"
          onClick={() => {
            const video = ref.current;
            if (!video) return;
            video.currentTime = 0;
            video.play().catch(() => {});
          }}
          className="absolute bottom-3 left-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-black/55 px-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-black/70"
        >
          <RotateCcw size={15} aria-hidden />
          Replay
        </button>
      )}
    </>
  );
}
