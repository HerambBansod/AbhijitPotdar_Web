import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="relative flex min-h-svh items-end overflow-hidden pt-28">
      <Image src="/images/house/sketch.webp" alt="" fill preload sizes="(max-width: 820px) 200vw, 100vw" className="object-cover object-[72%_50%]" />
      <div className="relative m-pad max-w-xl bg-paper p-8">
        <h1 className="display text-[clamp(40px,5vw,80px)]">This page was never built.</h1>
        <p className="mt-4">The address may have a typing mistake, or the page has moved.</p>
        <p className="mt-6 flex gap-8"><Link href="/" className="underlined">Go to the home page</Link><Link href="/services" className="underlined">See services</Link></p>
      </div>
    </div>
  );
}
