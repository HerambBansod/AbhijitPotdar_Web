import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Write your name."),
  phone: z.string().trim().regex(/^\+?[\d\s()-]+$/, "Use digits only, for example 98765 43210.").refine((v) => { const n = v.replace(/\D/g, "").length; return n >= 10 && n <= 15; }, "A phone number has at least 10 digits."),
  need: z.string().min(1, "Choose what you need."),
  place: z.string().trim().max(120, "Keep this under 120 characters."),
  message: z.string().trim().min(10, "Add a sentence about the work.").max(1200, "Keep this under 1,200 characters."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const enquiryText = (e: Enquiry) =>
  ["Hello, I have an enquiry from the website.", "", `Name: ${e.name}`, `Phone: ${e.phone}`, `Need: ${e.need}`, ...(e.place ? [`Site: ${e.place}`] : []), "", e.message].join("\n");
