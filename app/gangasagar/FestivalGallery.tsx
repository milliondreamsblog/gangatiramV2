"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import s from "./mela.module.css";

const moments = [
  {
    file: "golden-dawn.png",
    caption: "Gangasagar Mela · AI illustration",
    alt: "Illustration of pilgrims filling the sweeping shoreline of Sagar Island in golden morning light.",
    position: "54% 12%",
  },
  {
    file: "dawn.jpg",
    caption: "Sunrise at the confluence",
    alt: "A pilgrim lifts cupped hands towards the rising sun at Gangasagar.",
    position: "35% 38%",
  },
  {
    file: "sarees.jpg",
    caption: "After the sacred dip",
    alt: "Pilgrims hold a pink sari out in the sea breeze after bathing.",
    position: "24% 28%",
  },
  {
    file: "conch.jpg",
    caption: "Evening prayers on the shore",
    alt: "A devotee sounds a horn against the evening sky at Gangasagar.",
    position: "48% 32%",
  },
  {
    file: "ganga-aarti.png",
    caption: "Ganga aarti · AI illustration",
    alt: "Five priests raise flaming lamps towards the sea as devotees gather for evening aarti.",
    position: "62% 28%",
  },
];

export function FestivalGallery() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const advance = (by: number) => setIndex(i => (i + by + moments.length) % moments.length);

  return (
    <section
      className={s.gallery}
      aria-label="Gangasagar in images"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") advance(-1);
        if (event.key === "ArrowRight") advance(1);
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) advance(dx < 0 ? 1 : -1);
        start.current = null;
      }}
    >
      {moments.map((photo, i) => (
        <Image key={photo.file} className={s.frame} fill
          sizes={i === 0 ? "(max-width: 740px) 1050px, 100vw" : "(max-width: 640px) 150vw, 100vw"}
          src={`/gangasagar/${photo.file}`} alt={photo.alt}
          preload={i === 0} aria-hidden={i !== index}
          style={{ objectPosition: photo.position, opacity: i === index ? 1 : 0 }} />
      ))}
      <div className={s.galleryBar}>
        <p aria-live="polite" aria-atomic="true">
          <span>0{index + 1} / 0{moments.length}</span>
          {moments[index].caption}
        </p>
        <div>
          <button type="button" onClick={() => advance(-1)} aria-label="Previous photograph"><ArrowLeft size={20} /></button>
          <button type="button" onClick={() => advance(1)} aria-label="Next photograph"><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
