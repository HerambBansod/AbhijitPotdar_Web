"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { credits, groups, services } from "@/content/services";

/** The list of services, set like a drawing schedule. The photo follows the row you point at. */
export function Schedule() {
  const [active, setActive] = useState(services[0]);
  return (
    <div className="grid items-start gap-[clamp(28px,4vw,72px)] min-[821px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <figure className="sticky top-16 z-10 bg-paper pb-2.5 min-[821px]:top-24">
        <div className="relative aspect-video overflow-hidden min-[821px]:aspect-3/2">
          {services.map((s) => (
            <Image key={s.slug} src={s.image} alt={s === active ? s.alt : ""} fill sizes="(max-width: 820px) 92vw, 40vw" className={`object-cover transition-opacity duration-300 ${s === active ? "" : "opacity-0"}`} />
          ))}
        </div>
        <figcaption className="note mt-2.5">{active.alt}. {credits[active.credit]}.</figcaption>
      </figure>
      <div className="border-t-2">
        {groups.map((g) => (
          <div key={g.name} className="grid border-b-[1.5px] py-4.5 min-[821px]:grid-cols-[minmax(110px,2fr)_5fr]">
            <h3 className="pt-3 font-semibold">{g.name}</h3>
            <ul className="divide-y divide-line">
              {services.filter((s) => s.group === g.name).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} onPointerEnter={() => setActive(s)} onFocus={() => setActive(s)}
                    className={`condensed block border-l-4 py-2.5 text-[clamp(20px,1.9vw,30px)] transition-[padding,border-color] duration-200 ${s === active ? "border-red pl-5.5" : "border-transparent pl-3.5"}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
