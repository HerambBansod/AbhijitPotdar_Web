import Link from "next/link";
import { activeChannels, nav, site } from "@/content/site";
import { Logo } from "./logo";
import { ContactCell } from "./contact-cell";

/** Laid out like the title block in the corner of a drawing sheet. */
export function Footer() {
  const cell = "border-line px-5 pt-4 pb-5";
  return (
    <footer className="px-pad pb-pad">
      <div className="border-2">
        <div className="grid divide-y-[1.5px] divide-ink min-[821px]:auto-cols-fr min-[821px]:grid-flow-col min-[821px]:divide-x-[1.5px] min-[821px]:divide-y-0">
          {activeChannels.map((c) => <ContactCell key={c} channel={c} className={cell} />)}
        </div>
        <div className="flex flex-wrap items-center gap-x-4.5 gap-y-5 border-t-2 px-5 py-5">
          <Logo className="h-14" />
          <p className="leading-snug"><b className="font-semibold">{site.name}</b><br />{site.role}, {site.city}, {site.region}</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4.5 max-[820px]:text-[15px] min-[821px]:ml-auto">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => <Link key={n.href} href={n.href} className="py-2 underline-offset-6 hover:underline">{n.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
