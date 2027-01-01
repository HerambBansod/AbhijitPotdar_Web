import { widths } from "./image-widths.mjs";

/** Points every picture at the resized copies made by scripts/images.mjs, including on a sub-path such as GitHub Pages. */
export default function loader({ src, width }: { src: string; width: number }) {
  const size = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src.replace("/images/", `/sized/${size}/`)}`;
}
