"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { channels, site } from "@/content/site";
import { enquirySchema, enquiryText, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";

const way = site.whatsapp ? "whatsapp" : site.email ? "email" : "instagram";
const action = { whatsapp: "Send on WhatsApp", email: "Send by email", instagram: "Copy message for Instagram" }[way];
const note = {
  whatsapp: "Opens WhatsApp with your message filled in. You press send there.",
  email: "Opens your email app with your message filled in. You press send there.",
  instagram: "Copies your message so that you can paste it into an Instagram chat.",
}[way];

const input = "mt-1.5 block w-full rounded-none border-[1.5px] border-ink bg-sheet px-3.5 py-3 text-ink aria-invalid:border-red aria-invalid:bg-white";

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [done, setDone] = useState<{ text: string; copied: boolean } | null>(null);

  // A service page links here with ?service=..., which picks that service in the list.
  useEffect(() => {
    const wanted = services.find((s) => s.slug === new URLSearchParams(location.search).get("service"));
    const need = form.current?.elements.namedItem("need");
    if (wanted && need instanceof HTMLSelectElement) need.value = wanted.title;
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const el = event.currentTarget;
    const result = enquirySchema.safeParse(Object.fromEntries(new FormData(el)));
    if (!result.success) {
      const found: EnquiryErrors = {};
      for (const issue of result.error.issues) found[issue.path[0] as keyof Enquiry] ??= issue.message;
      setErrors(found); setDone(null);
      (el.elements.namedItem(Object.keys(found)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    const text = enquiryText(result.data);
    if (way === "whatsapp") window.open(`${channels.whatsapp.href}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    if (way === "email") window.open(`${channels.email.href}?subject=${encodeURIComponent(`Enquiry: ${result.data.need}`)}&body=${encodeURIComponent(text)}`, "_self");
    const copied = way === "instagram" && await navigator.clipboard.writeText(text).then(() => true, () => false);
    setDone({ text, copied });
  }

  const field = (name: keyof Enquiry) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined, className: input });
  const error = (name: keyof Enquiry) => errors[name] && <p id={`${name}-error`} className="mt-1.5 font-semibold text-red">{errors[name]}</p>;

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
      <div><label htmlFor="name" className="font-semibold">Your name</label><input {...field("name")} autoComplete="name" />{error("name")}</div>
      <div><label htmlFor="phone" className="font-semibold">Phone number</label><input {...field("phone")} type="tel" autoComplete="tel" />{error("phone")}</div>
      <div>
        <label htmlFor="need" className="font-semibold">What do you need?</label>
        <select {...field("need")} defaultValue=""><option value="" disabled>Choose one</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>A complete house</option><option>Not sure yet</option></select>{error("need")}
      </div>
      <div><label htmlFor="place" className="font-semibold">Where is the site? <span className="font-normal text-soft">(optional)</span></label><input {...field("place")} />{error("place")}</div>
      <div className="sm:col-span-2"><label htmlFor="message" className="font-semibold">About the work</label><textarea {...field("message")} rows={5} />{error("message")}</div>
      <div className="sm:col-span-2">
        <button type="submit" className="bg-red px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-[#a8231c]">{action}</button>
        <p className="mt-3 text-soft">{note}</p>
        <div role="status">
          {done && (
            <div className="mt-5 border-2 p-5">
              {way !== "instagram" && <p className="font-semibold">Your message is ready in {channels[way].label}. Nothing opened? Copy it from here.</p>}
              {way === "instagram" && <p className="font-semibold">{done.copied ? "Message copied." : "Copying was blocked. Select the text below and copy it."} <a className="underlined" href={channels.instagram.href} target="_blank" rel="noopener noreferrer">Open Instagram</a> and paste it into a chat.</p>}
              <pre className="mt-3 font-mono text-[14px] whitespace-pre-wrap">{done.text}</pre>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
