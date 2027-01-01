import Link from "next/link";

/** The last line of an inner page: one question and one way forward. */
export function Closing({ title, action = "Start a project", href = "/contact" }: { title: string; action?: string; href?: string }) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-8 px-pad py-section">
      <h2 className="display t-section max-w-[16ch]">{title}</h2>
      <Link href={href} className="bg-red px-7 py-4.5 text-lg font-semibold text-white transition-colors hover:bg-[#a8231c]">{action}</Link>
    </section>
  );
}
