import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { groups, services } from "@/content/services";

export const metadata: Metadata = { title: "Services", description: "Architectural design, RCC structural design, approval drawings, estimates, construction and repair in Kolhapur." };

export default function Services() {
  return (
    <>
      <PageHead title="One set of drawings, start to finish.">
        <p>Take one service or the whole job. Each one below says what you get and what to bring to the first meeting.</p>
      </PageHead>
      {groups.map((g) => (
        <section key={g.name} aria-labelledby={g.name} className="grid border-t-2 px-pad py-10 min-[821px]:grid-cols-[3fr_9fr] min-[821px]:gap-10">
          <div className="mb-6 min-[821px]:sticky min-[821px]:top-28 min-[821px]:self-start">
            <h2 id={g.name} className="display text-[clamp(32px,3.4vw,56px)]">{g.name}</h2>
            <p className="mt-3 max-w-[26ch] text-soft">{g.line}</p>
          </div>
          <ul className="divide-y divide-line">
            {services.filter((s) => s.group === g.name).map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group grid grid-cols-[104px_1fr] items-center gap-5 py-5 min-[821px]:grid-cols-[minmax(180px,3fr)_6fr] min-[821px]:gap-9">
                  <span className="relative aspect-square overflow-hidden min-[821px]:aspect-3/2">
                    <Image src={s.image} alt="" fill preload={g.name === "Design" && i === 0} sizes="(max-width: 820px) 170px, 24vw" className="object-cover transition-transform duration-500 group-hover:scale-106" />
                  </span>
                  <span><b className="condensed t-row block decoration-red decoration-2 underline-offset-6 group-hover:underline">{s.title}</b><span className="mt-1.5 block max-w-[48ch] leading-snug text-soft">{s.summary}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="note border-t-2 px-pad pt-4">Designs, drawings and site photos from the practice. The repair picture is a stock photo.</p>
      <Closing title="Not sure which one you need?" action="Describe the problem" />
    </>
  );
}
