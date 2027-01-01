import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/photo";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const facts = [["Type", p.kind], ["Shown as", p.stage], ["Place", p.place], ["Year", p.year], ["Built-up area", p.area]].filter(([, v]) => v);
  const [first, ...rest] = p.gallery;
  return (
    <>
      <div className="relative flex h-[min(92svh,900px)] min-h-130 items-end bg-ink text-cream">
        <Image src={p.image} alt={p.alt} fill preload fetchPriority="high" sizes="(max-width: 820px) 160vw, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[rgba(14,20,32,.86)] via-[rgba(14,20,32,.2)] via-55% to-transparent" />
        <div className="relative w-full px-pad pb-10">
          <h1 className="display t-page">{p.title}</h1>
          <p className="mt-4 max-w-[44ch] text-[clamp(18px,1.5vw,23px)] leading-snug">{p.summary}</p>
        </div>
      </div>
      <dl className="grid auto-cols-fr grid-cols-2 border-b-2 min-[821px]:grid-flow-col min-[821px]:grid-cols-none">
        {facts.map(([k, v]) => (
          <div key={k} className="border-line px-pad py-5 max-[820px]:border-b min-[821px]:border-r min-[821px]:last:border-r-0"><dt className="font-mono text-[13px]">{k}</dt><dd className="font-semibold">{v}</dd></div>
        ))}
      </dl>
      <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-12 px-pad py-[clamp(56px,7vw,112px)] min-[821px]:grid-cols-[7fr_5fr]">
        <div className="max-w-[56ch] space-y-5 text-[clamp(18px,1.4vw,22px)]">{p.body.map((t) => <p key={t}>{t}</p>)}</div>
        <div>
          <h2 className="condensed t-row border-b-2 pb-3">Services used</h2>
          <ul className="divide-y divide-line">{p.services.map(getService).filter((s) => s !== undefined).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="block py-3 decoration-red decoration-2 underline-offset-6 hover:underline">{s.title}</Link></li>)}</ul>
        </div>
      </div>
      <div className="grid gap-6 px-pad min-[821px]:grid-cols-2">
        {first && <div className="min-[821px]:col-span-2"><Photo {...first} sizes="92vw" className="aspect-3/2 min-[821px]:aspect-21/10" /></div>}
        {rest.map((g, i) => {
          const wide = rest.length % 2 === 1 && i === rest.length - 1;
          return <div key={g.src} className={wide ? "min-[821px]:col-span-2" : ""}><Photo {...g} sizes={`(max-width: 820px) 92vw, ${wide ? 92 : 46}vw`} className={wide ? "aspect-3/2 min-[821px]:aspect-21/10" : undefined} /></div>;
        })}
      </div>
      <Link href={`/projects/${next.slug}`} className="group my-section grid items-center gap-8 border-y-2 px-pad py-8 min-[821px]:grid-cols-[8fr_4fr]">
        <span><span className="block text-soft">Next project</span><b className="display t-section block decoration-red decoration-4 underline-offset-8 group-hover:underline">{next.title}</b></span>
        <span className="relative block aspect-3/2 overflow-hidden"><Image src={next.image} alt="" fill sizes="(max-width: 820px) 92vw, 30vw" className="object-cover" /></span>
      </Link>
    </>
  );
}
