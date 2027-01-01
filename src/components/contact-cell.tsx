import { channels, type Channel } from "@/content/site";

export function ContactCell({ channel, className = "" }: { channel: Channel; className?: string }) {
  const { label, value, href } = channels[channel];
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className={`transition-colors hover:bg-ink hover:text-paper ${className}`}>
      <span className="block font-mono text-[13px]">{label}</span>
      <span className="block font-semibold [overflow-wrap:anywhere]">{value}</span>
    </a>
  );
}
