"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { kinds, projects, type Kind } from "@/content/projects";

const spans = ["min-[821px]:col-span-7", "min-[821px]:col-span-5", "min-[821px]:col-span-5", "min-[821px]:col-span-7"];

export function ProjectGrid() {
  const [kind, setKind] = useState<Kind | "All">("All");
  const shown = projects.filter((p) => kind === "All" || p.kind === kind);
  return (
    <section className="px-pad" aria-label="Project list">
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {(["All", ...kinds] as const).map((k) => (
          <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className="border-[1.5px] border-ink px-4 py-2 font-medium transition-colors hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-paper">{k}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} shown</p>
      <ul className="grid gap-x-6 gap-y-10 min-[821px]:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li key={p.slug} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className={shown.length % 2 && i === shown.length - 1 ? "min-[821px]:col-span-12" : spans[i % 4]}>
              <Link href={`/projects/${p.slug}`} className="group block">
                <span className="relative block aspect-3/2 overflow-hidden min-[821px]:aspect-auto min-[821px]:h-[clamp(300px,36vw,600px)]">
                  <Image src={p.image} alt={p.alt} fill preload={i === 0 && kind === "All"} sizes="(max-width: 820px) 92vw, 56vw" className="object-cover transition-transform duration-500 group-hover:scale-104" />
                </span>
                <b className="condensed t-row mt-3.5 block decoration-red decoration-2 underline-offset-6 group-hover:underline">{p.title}</b>
                <span className="block text-soft">{p.summary}</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
