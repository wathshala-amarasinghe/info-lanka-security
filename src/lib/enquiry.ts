import { z } from "zod";
import { services } from "../content/home.ts";
import { normalizePhone } from "./phone.ts";

export const enquiryAction = "quotation";
export const enquiryUnavailable = "Online quotations are currently unavailable.";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: z.string().trim().transform((value, context) => {
    const phone = normalizePhone(value);
    if (phone) return phone;
    context.addIssue({ code: "custom", message: "Enter a Sri Lankan number or include your international country code." });
    return z.NEVER;
  }),
  email: z.string().trim().pipe(z.union([z.literal(""), z.email("Enter a valid email address.").max(254)])).default(""),
  service: z.string().refine((value) => services.some(({ id }) => value === id), "Select a service."),
  location: z.string().trim().min(2, "Enter the site location.").max(160),
  message: z.string().trim().min(8, "Briefly describe your requirements.").max(2000),
});

export const submissionSchema = z.object({
  enquiry: enquirySchema,
  website: z.literal("").optional(),
  token: z.string().min(1).max(2048),
  requestId: z.uuid(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string[]>>;
