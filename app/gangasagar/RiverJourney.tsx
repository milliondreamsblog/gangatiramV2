"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { shopItems } from "@/content/shop";
import s from "./mela.module.css";

const last = shopItems.length - 1;

// A schematic, with each bend passing through one of the printed spreads.
const river = "M0 36 Q50 5 100 36 C175 88 223 4 300 36 S427 75 500 36 S635 8 700 36 S828 81 900 36 S1035 0 1100 36 Q1150 67 1200 36";

export function RiverJourney() {
  const [index, setIndex] = useState(last);
  const route = useRef<HTMLDivElement>(null);
  const visible = useInView(route, { amount: 0.5, once: true });
  const item = shopItems[index];
  return (
    <div className={s.journey}>
      <div ref={route} className={s.route} role="group" aria-label="Choose a place along Ganga">
        <svg viewBox="0 0 1200 74" preserveAspectRatio="none" aria-hidden="true">
          <path d={river} stroke="#d8c5a8" />
          <path d={river} stroke="#aa4823" strokeWidth="2" pathLength="1" strokeDasharray="1"
            strokeDashoffset={visible ? 1 - (index + 0.5) / shopItems.length : 1} />
        </svg>
        {shopItems.map((stop, i) =>
          <button key={stop.slug} onClick={() => setIndex(i)} aria-pressed={index === i} aria-label={stop.name}>
            <span>{stop.name.split(" — ")[0]}</span><b>{String(i + 1).padStart(2, "0")}</b>
          </button>
        )}
      </div>
      <div className={s.controls}>
        <button aria-label="Previous spread" onClick={() => setIndex(index === 0 ? last : index - 1)}><ArrowLeft /></button>
        <p aria-live="polite">{item.name}<small>{item.price}</small></p>
        <button aria-label="Next spread" onClick={() => setIndex(index === last ? 0 : index + 1)}><ArrowRight /></button>
      </div>
      <a href={item.image} target="_blank" rel="noreferrer" className={s.spread} key={item.slug} aria-label={"Open full-size pages for " + item.slug + " in a new tab"}>
        <Image src={item.image} alt={item.name} fill sizes="(max-width: 960px) 90vw, 850px" />
        <Maximize2 size={34} />
      </a>
    </div>
  );
}
