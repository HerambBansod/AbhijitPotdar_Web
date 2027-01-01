import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuildStrip } from "@/components/build-strip";
import { Closing } from "@/components/closing";
import { Photo } from "@/components/photo";
import { credits, getService, services } from "@/content/services";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: `${s.summary} ${s.title} in Kolhapur by Er. Abhijit C. Potdar.` } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="condensed t-row border-b-2 pb-3">{title}</h2>
      <ul className="divide-y divide-line">{items.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>
    </div>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map(getService).filter((x) => x !== undefined);
  return (
    <>
      <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-8 px-pad pt-[clamp(104px,8.5vw,140px)] min-[821px]:grid-cols-[5fr_7fr] min-[821px]:items-end">
        <div>
          <Link href="/services" className="underlined">All services</Link>
          <h1 className="display mt-6 text-[clamp(44px,6vw,100px)]">{s.title}</h1>
          <p className="mt-5 max-w-[36ch] text-[clamp(18px,1.5vw,23px)] leading-snug">{s.summary}</p>
        </div>
        <Photo src={s.image} alt={s.alt} preload sizes="(max-width: 820px) 92vw, 56vw" className="aspect-3/2 min-[821px]:aspect-auto min-[821px]:h-[min(38vw,68vh)]" caption={`${s.alt}. ${credits[s.credit]}.`} />
      </div>
      <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-12 px-pad pt-[clamp(56px,7vw,112px)] min-[821px]:grid-cols-[5fr_4fr_3fr]">
        <p className="max-w-[48ch] text-[clamp(18px,1.4vw,22px)]">{s.body}</p>
        <List title="What you get" items={s.get} />
        <List title="What to bring" items={s.bring} />
      </div>
      <section className="px-pad pt-section">
        <h2 className="display mb-8 text-[clamp(30px,3.6vw,58px)]">Where it fits in the build</h2>
        <BuildStrip active={s.stage} />
        <p className="note mt-4">Illustrative house, not a completed project.</p>
      </section>
      <section className="px-pad pt-section">
        <h2 className="condensed t-row border-b-2 pb-3">Often taken together</h2>
        <ul className="divide-y divide-line">
          {related.map((r) => (
            <li key={r.slug}><Link href={`/services/${r.slug}`} className="group grid gap-x-10 py-4 min-[821px]:grid-cols-2 min-[821px]:items-baseline"><b className="condensed t-row decoration-red decoration-2 underline-offset-6 group-hover:underline">{r.title}</b><span className="text-soft">{r.summary}</span></Link></li>
          ))}
        </ul>
      </section>
      <Closing title="Is this what your site needs?" action="Ask about this service" href={`/contact?service=${s.slug}`} />
    </>
  );
}
