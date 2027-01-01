import Link from "next/link";
import { Compare } from "@/components/home/compare";
import { Hero } from "@/components/home/hero";
import { Schedule } from "@/components/home/schedule";
import { Closing } from "@/components/closing";
import { Photo } from "@/components/photo";
import { projects } from "@/content/projects";
import { channels, site } from "@/content/site";

const picks = ["function-hall", "tiled-roof-house", "house-over-a-shop"].map((s) => projects.find((p) => p.slug === s)!);

export default function Home() {
  return (
    <>
      <Hero />
      <section className="px-pad py-section">
        <h2 className="display t-section mb-[clamp(36px,5vw,72px)] max-w-[18ch]">What can be designed, engineered and built.</h2>
        <Schedule />
      </section>

      <section aria-labelledby="compare">
        <div className="flex flex-wrap items-end justify-between gap-6 px-pad pb-[clamp(28px,4vw,56px)]">
          <h2 id="compare" className="display t-section max-w-[14ch]">See it before it is built.</h2>
          <p className="max-w-[40ch]">Drag across the picture. On one side is the drawing, on the other the finished house.</p>
        </div>
        <Compare />
        <p className="note px-pad pt-2.5">A 3D design by {site.name}, with a line drawing made from it.</p>
      </section>

      <section className="px-pad pt-section">
        <div className="grid items-end gap-6 min-[821px]:grid-cols-[5fr_4fr_3fr]">
          {picks.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
              <Photo src={p.image} alt={p.alt} sizes="(max-width: 820px) 92vw, 40vw" className={["aspect-3/2", "aspect-5/4", "aspect-4/5 max-[820px]:aspect-3/2"][i]} />
              <b className="condensed t-row mt-3 block decoration-red decoration-2 underline-offset-6 group-hover:underline">{p.title}</b>
              <span className="note">{p.stage}</span>
            </Link>
          ))}
        </div>
        <Link href="/projects" className="underlined mt-10 inline-block">See all projects</Link>
      </section>

      <section className="grid items-center gap-[clamp(32px,5vw,88px)] px-pad pt-section min-[821px]:grid-cols-[7fr_5fr]">
        <Photo src="/images/work/slab-team.webp" alt="A team on slab formwork with drawings in hand" sizes="(max-width: 820px) 92vw, 55vw" caption="Slab work in progress" />
        <div>
          <h2 className="display t-section">The person who draws it is the person on site.</h2>
          <p className="mt-7 max-w-[52ch]">{site.name} works from {site.city}, {site.region}. The work covers elevations, interiors and landscape, the structural and approval drawings, and the construction that follows.</p>
          <p className="mt-7 flex flex-wrap gap-x-8 gap-y-4"><Link href="/about" className="underlined">More about the practice</Link><a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="underlined">Site visits on Instagram</a></p>
        </div>
      </section>
      <Closing title="Have a plot, a plan or a problem?" />
    </>
  );
}
