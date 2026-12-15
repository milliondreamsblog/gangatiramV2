"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import s from "./mela.module.css";

export function SevaImages() {
  const panel = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(panel, { amount: 0.2 });
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const clip = video.current;
    if (!clip || !motion || failed) return;
    if (!inView || paused) {
      clip.pause();
      return;
    }
    let active = true;
    clip.play().catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [motion, inView, paused, failed]);

  return (
    <figure>
      <div ref={panel} className={s.sevaImages}>
        <div className={s.lampPanel}>
          <Image src="/gangasagar/diya.png" fill sizes="(max-width: 740px) 44vw, 22vw"
            alt="A clay diya burning on the shore at dusk." />
          {motion && !failed && (
            <>
              <video ref={video} muted loop playsInline preload="none" aria-hidden="true"
                src="/gangasagar/diya-calm.mp4" onPlaying={() => setPlaying(true)}
                onError={() => setFailed(true)} style={{ opacity: playing ? 1 : 0 }} />
              {playing && (
                <button type="button" aria-label={paused ? "Play diya animation" : "Pause diya animation"}
                  onClick={() => setPaused(value => !value)}>
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              )}
            </>
          )}
        </div>
        <div>
          <Image src="/gangasagar/khichdi-prasad.png" fill sizes="(max-width: 740px) 56vw, 28vw"
            alt="A volunteer ladles warm khichdi prasad into a leaf bowl." />
        </div>
      </div>
      <figcaption className={s.artCredit}>AI illustrations of the diya and khichdi seva</figcaption>
    </figure>
  );
}
