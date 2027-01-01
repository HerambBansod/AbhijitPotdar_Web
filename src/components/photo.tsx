import Image from "next/image";

interface Props { src: string; alt: string; sizes: string; className?: string; caption?: React.ReactNode; preload?: boolean }

/** A photo that fills its box. Give the box its shape with className. */
export function Photo({ src, alt, sizes, className = "aspect-3/2", caption, preload }: Props) {
  return (
    <figure>
      <div className={`relative overflow-hidden ${preload ? "" : "uncover"} ${className}`}><Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" /></div>
      {caption && <figcaption className="note mt-2.5">{caption}</figcaption>}
    </figure>
  );
}
