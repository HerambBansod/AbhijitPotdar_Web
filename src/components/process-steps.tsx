"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { process, stages } from "@/content/stages";

const pictures: string[] = stages.map((s) => s.image).filter((src) => process.some((p) => p.image === src));

/** On wide screens the house stays put and is built up as the steps pass. On phones each step has its own picture. */
export function ProcessSteps() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))), { rootMargin: "-50% 0px -50% 0px" });
    list.current?.querySelectorAll("[data-step]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  const level = pictures.indexOf(process[active].image);
  return (
    <div className="grid px-pad min-[821px]:grid-cols-[7fr_5fr] min-[821px]:gap-[clamp(32px,5vw,88px)]">
      <div aria-hidden className="sticky top-24 hidden h-[calc(100svh-128px)] self-start min-[821px]:block">
        <div className="relative size-full overflow-hidden bg-sheet">
          {pictures.map((src, i) => (
            <Image key={src} src={src} alt="" fill preload={i === 0} sizes="90vw" className={`object-cover object-[74%_50%] transition-[--v] duration-1200 ease-out ${i ? "rise" : ""}`} style={{ "--v": i <= level ? "114%" : "0%" } as React.CSSProperties} />
          ))}
          <p className="absolute right-0 bottom-0 bg-paper px-3 py-2 font-mono text-[13px]">Illustrative house, not a completed project</p>
        </div>
      </div>
      <ol ref={list}>
        {process.map((s, i) => (
          <li key={s.title} data-step={i} className="border-t-2 py-8 min-[821px]:flex min-[821px]:min-h-[72svh] min-[821px]:flex-col min-[821px]:justify-center">
            {(i === 0 || process[i - 1].image !== s.image) && (
              <div className="relative mb-6 aspect-4/3 overflow-hidden min-[821px]:hidden"><Image src={s.image} alt={s.alt} fill sizes="(max-width: 820px) 130vw, 1px" className="object-cover object-[74%_50%]" /></div>
            )}
            <h2 className="display text-[clamp(34px,4vw,64px)]"><span className="text-red">{i + 1}.</span> {s.title}</h2>
            <p className="mt-5 max-w-[46ch]">{s.body}</p>
            <p className="mt-5 max-w-[46ch] border-l-4 border-red pl-4 font-semibold">{s.you}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
