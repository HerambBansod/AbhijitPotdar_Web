import type { Metadata } from "next";
import { ContactCell } from "@/components/contact-cell";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHead } from "@/components/page-head";
import { Photo } from "@/components/photo";
import { activeChannels, site } from "@/content/site";

export const metadata: Metadata = { title: "Start a project", description: `Contact ${site.name} in ${site.city} about a house, a structural design, an approval drawing or a repair.` };

const ready = ["Plot size, and the papers if you have them", "How many rooms and floors you want", "Your budget range and when you hope to start", "Photos of the site or of the problem"];

export default function Contact() {
  return (
    <>
      <PageHead title="Have a plot, a plan or a problem?"><p>Write a few lines about it. The first message only needs to say what you have and what you want.</p></PageHead>
      <div className="grid gap-x-[clamp(32px,5vw,88px)] gap-y-14 px-pad min-[821px]:grid-cols-[7fr_5fr]">
        <EnquiryForm />
        <div>
          <div className="divide-y divide-line border-2">
            {activeChannels.map((c) => <ContactCell key={c} channel={c} className="block px-5 py-3.5" />)}
            <div className="px-5 py-3.5"><span className="block font-mono text-[13px]">Based in</span><span className="font-semibold">{site.address || `${site.city}, ${site.region}`}</span></div>
          </div>
        </div>
      </div>
      <section className="grid items-center gap-[clamp(32px,5vw,88px)] px-pad py-section min-[821px]:grid-cols-[6fr_6fr]">
        <Photo src="/images/work/apartment-plan.webp" alt="Furnished floor plans with room sizes" sizes="(max-width: 820px) 92vw, 46vw" caption="Floor plans from a residential building" />
        <div><h2 className="display text-[clamp(32px,4vw,64px)]">Useful to have ready</h2><ul className="mt-6 divide-y divide-line border-y-2">{ready.map((r) => <li key={r} className="py-3.5">{r}</li>)}</ul></div>
      </section>
    </>
  );
}
