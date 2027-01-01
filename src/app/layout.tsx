import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionConfig } from "motion/react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { channels, site } from "@/content/site";
import "./globals.css";

const archivo = localFont({ src: "../fonts/archivo.woff2", variable: "--font-archivo", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
const plex = localFont({ src: "../fonts/plexmono.woff2", variable: "--font-plex", weight: "400", preload: false });

const description = "House design, RCC structural engineering and construction in Kolhapur, Maharashtra, by Er. Abhijit C. Potdar.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, civil engineer in ${site.city}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, images: [{ url: "/images/house/share.jpg", width: 1200, height: 630, alt: "Illustrated two-storey house at dusk" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ece6da" };

const business = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, description, url: site.url,
  address: { "@type": "PostalAddress", ...(site.address && { streetAddress: site.address }), addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
  ...(site.phone && { telephone: site.phone }), ...(site.email && { email: site.email }), sameAs: [channels.instagram.href],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${plex.variable}`}>
      <body className="font-sans">
        <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 bg-red px-4 py-2 text-white focus:translate-y-0">Skip to content</a>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
