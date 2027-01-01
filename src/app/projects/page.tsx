import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PageHead } from "@/components/page-head";
import { ProjectGrid } from "@/components/project-grid";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: "Houses, apartments, a function hall and home layouts designed in Kolhapur." };

export default function Projects() {
  return (
    <>
      <PageHead title="Houses, halls and apartments.">
        <p>Designs by {site.name}, shown as the 3D views and plans that clients see before work starts. More are on <a className="underlined" href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
      </PageHead>
      <ProjectGrid />
      <Closing title="Planning something similar?" />
    </>
  );
}
