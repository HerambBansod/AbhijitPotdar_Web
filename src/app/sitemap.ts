import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/projects", ...projects.map((p) => `/projects/${p.slug}`), "/process", "/about", "/contact"];
  return paths.map((p) => ({ url: `${site.url}${p}/` }));
}
