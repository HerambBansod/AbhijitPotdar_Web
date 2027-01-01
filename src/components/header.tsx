"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./logo";
import { useHomeTone } from "@/lib/header-tone";

export function Header() {
  const path = usePathname().replace(/(.)\/$/, "$1"), homeTone = useHomeTone(), tone = path === "/" ? homeTone : "solid";
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = menu.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  // Close the menu if the window is widened past the phone layout.
  useEffect(() => {
    const wide = matchMedia("(min-width: 821px)"), close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined) as "page" | "true" | undefined;
  const mark = (
    <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 font-semibold max-[820px]:text-[15px]">
      <Logo className="h-8.5" /> {site.name}
    </Link>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-pad py-4 transition-[color,background-color] duration-400 ${tone === "solid" ? "bg-paper shadow-[0_1px_0_var(--color-line)]" : ""} ${tone === "over" ? "text-cream" : "text-ink"}`}>
      {mark}
      <nav aria-label="Main" className="hidden items-center gap-[clamp(14px,2.2vw,34px)] min-[821px]:flex">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href)} className="py-2.5 decoration-2 underline-offset-6 hover:underline aria-[current]:underline aria-[current]:decoration-red">{n.label}</Link>
        ))}
        <Link href="/contact" aria-current={current("/contact")} className="bg-red px-4.5 py-2.5 text-white transition-colors hover:bg-[#a8231c]">Start a project</Link>
      </nav>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="-my-1 border-[1.5px] border-current px-4 py-2 font-semibold min-[821px]:hidden">Menu</button>

      <dialog ref={menu} onClose={() => setOpen(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-red text-white">
        <div className="flex min-h-full flex-col px-pad py-4">
          <div className="flex items-center justify-between">
            {mark}
            <button type="button" autoFocus onClick={() => setOpen(false)} className="-my-1 border-[1.5px] px-4 py-2 font-semibold focus-visible:outline-white">Close</button>
          </div>
          <nav aria-label="Menu" className="my-auto py-8">
            <ul className="border-t-2">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Start a project" }].map((n) => (
                <li key={n.href} className="border-b border-white/50">
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)} className="display block py-3.5 text-[clamp(34px,10.5vw,60px)] focus-visible:outline-white aria-[current=page]:pl-4">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <p>{site.role}, {site.city}</p>
        </div>
      </dialog>
    </header>
  );
}
