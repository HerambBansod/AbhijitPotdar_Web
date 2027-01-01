"use client";

import Image from "next/image";
import { useState } from "react";

/** Drag across to compare the drawing with the finished house. Works with the keyboard too. */
export function Compare() {
  const [x, setX] = useState(50);
  const img = "object-cover object-[50%_60%]";
  return (
    <div className="relative h-[112vw] touch-pan-y overflow-hidden min-[821px]:h-[min(56.6vw,88vh)]">
      <Image src="/images/work/balcony-house-day.webp" alt="3D design of a house with glass balconies" fill sizes="(max-width: 820px) 170vw, 100vw" className={img} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        <Image src="/images/work/balcony-house-drawing.webp" alt="The same house as a line drawing" fill sizes="(max-width: 820px) 170vw, 100vw" className={img} />
      </div>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Compare the drawing with the finished house" className="peer absolute inset-0 m-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -ml-0.5 w-0.75 bg-red peer-focus-visible:[&>svg]:outline-3 peer-focus-visible:[&>svg]:outline-ink" style={{ left: `${x}%` }}>
        <svg viewBox="0 0 24 24" className="absolute top-1/2 left-1/2 size-13.5 -translate-1/2 bg-red p-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
      </span>
    </div>
  );
}
