/**
 * Contact details and site-wide text. Fill in the empty values and every page updates.
 * A contact method is left out of the site while its value is empty.
 */
export const site = {
  name: "Er. Abhijit C. Potdar",
  role: "Civil engineer and architectural designer",
  qualifications: "DCE, BE Civil",
  experience: "Nine years of practice, with more than 710 projects and 750 designs.",
  city: "Kolhapur",
  region: "Maharashtra",
  phone: "+91 96046 44554",
  whatsapp: "919604644554", // digits only with country code
  email: "", // example: "name@example.com"
  address: "", // office address, if there is one
  instagram: "abhijit_potdar_er_page",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export type Channel = "whatsapp" | "phone" | "email" | "instagram";

export const channels: Record<Channel, { label: string; value: string; href: string }> = {
  whatsapp: { label: "WhatsApp", value: site.whatsapp && site.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3"), href: site.whatsapp && `https://wa.me/${site.whatsapp}` },
  phone: { label: "Phone", value: site.phone, href: site.phone && `tel:${site.phone.replace(/[^+\d]/g, "")}` },
  email: { label: "Email", value: site.email, href: site.email && `mailto:${site.email}` },
  instagram: { label: "Instagram", value: `@${site.instagram}`, href: `https://www.instagram.com/${site.instagram}/` },
};

/** The contact methods that have been filled in. */
export const activeChannels = (Object.keys(channels) as Channel[]).filter((c) => channels[c].href);

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
] as const;
