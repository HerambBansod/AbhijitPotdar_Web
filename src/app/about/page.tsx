import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { Photo } from "@/components/photo";
import { channels, site } from "@/content/site";

export const metadata: Metadata = { title: "About", description: `${site.name} is a civil engineer and architectural designer in ${site.city}, ${site.region}.` };

const roles = [
  { title: "Designer", text: "Draws the plan and elevation, and shows them in 3D so that you can judge the house before it exists.", photo: "balcony-house-dusk", alt: "3D design of a house with glass balconies at dusk" },
  { title: "Engineer", text: "Sizes the footings, columns, beams and slabs, and prepares the drawings for approval.", photo: "structure-drawing", alt: "Footing layout and column steel details" },
  { title: "Contractor", text: "Runs the site, checks the work against the drawing and hands over the finished building.", photo: "slab-team", alt: "Team on slab formwork with drawings in hand" },
];

export default function About() {
  return (
    <>
      <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-9 px-pad pt-[clamp(104px,8.5vw,140px)] min-[821px]:grid-cols-[6fr_6fr] min-[821px]:items-end">
        <div>
          <h1 className="display text-[clamp(44px,6.2vw,104px)]">The person who draws it is the person on site.</h1>
          <p className="mt-7 max-w-[48ch] text-[clamp(18px,1.4vw,22px)]">{site.name} is a civil engineer and architectural designer in {site.city}, {site.region}. The practice takes a house from its first plan to its last coat of paint.</p>
          <p className="mt-5 max-w-[48ch] font-semibold">{site.qualifications}. {site.experience}</p>
        </div>
        <Photo src="/images/work/slab-check.webp" alt="Formwork being checked before a slab is cast" preload sizes="(max-width: 820px) 92vw, 48vw" className="aspect-3/2 min-[821px]:aspect-auto min-[821px]:h-[min(46vw,72vh)]" caption="Slab work in progress" />
      </div>

      <section className="px-pad pt-section">
        <h2 className="display t-section mb-12 max-w-[16ch]">Three jobs, one set of drawings.</h2>
        {roles.map((r) => (
          <div key={r.title} className="grid items-center gap-x-10 gap-y-4 border-t-2 py-7 min-[821px]:grid-cols-[4fr_5fr_3fr]">
            <h3 className="display text-[clamp(32px,4vw,64px)]">{r.title}</h3>
            <p className="max-w-[44ch]">{r.text}</p>
            <Photo src={`/images/work/${r.photo}.webp`} alt={r.alt} sizes="(max-width: 820px) 92vw, 24vw" />
          </div>
        ))}
        <p className="note border-t-2 pt-4">A 3D design, a structural drawing and a site photo from the practice</p>
      </section>

      <section className="mt-section bg-ink px-pad py-section text-paper">
        <h2 className="display t-section max-w-[18ch]">Why it helps to have one name on the drawings.</h2>
        <div className="mt-12 grid gap-10 min-[821px]:grid-cols-[6fr_5fr]">
          <p className="max-w-[50ch] text-[clamp(20px,1.9vw,30px)] leading-snug">When the designer, the structural engineer and the contractor are three different people, a beam lands across a window and nobody owns the mistake.</p>
          <div className="max-w-[48ch] space-y-5">
            <p>Here the plan, the steel and the finished wall answer to the same set of drawings. A question on site goes back to the person who drew the line.</p>
            <p>You can also take a single service. A structural design, an approval set or an estimate can be done on its own.</p>
            <p className="flex flex-wrap gap-x-8 gap-y-4 pt-2"><Link href="/services" className="underlined">See the services</Link><a href={channels.instagram.href} target="_blank" rel="noopener noreferrer" className="underlined">Follow the work on Instagram</a></p>
          </div>
        </div>
      </section>
      <Closing title="Meet on the plot or over a plan." action="Get in touch" />
    </>
  );
}
