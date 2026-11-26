import { isIP } from "node:net";
import { z } from "zod";
import { company } from "../content/company.ts";
import { normalizePhone } from "./phone.ts";

export function publicSiteUrl(value = process.env.NEXT_PUBLIC_SITE_URL) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.port || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return undefined;
    if (!hostname.includes(".") || isIP(hostname) || /\.(?:localhost|local|internal|test|invalid|example)\.?$/.test(hostname)) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

const productionContext = process.env.NODE_ENV === "production"
  && (!process.env.CONTEXT || process.env.CONTEXT === "production");

export const siteUrl = publicSiteUrl();
export const publicIndexing = productionContext && Boolean(siteUrl) && process.env.SEARCH_INDEXING_ENABLED === "true";
export const showDemoContent = process.env.NODE_ENV === "development";

function confirmedEmail(value?: string) {
  const email = z.email().max(254).safeParse(value?.trim());
  return email.success && !/@(?:example\.(?:com|net|org)|[^@]+\.(?:test|example|invalid))$/i.test(email.data)
    ? email.data : undefined;
}

export const privacyEmail = confirmedEmail(process.env.NEXT_PUBLIC_PRIVACY_EMAIL);
const retention = process.env.PRIVACY_RETENTION_DAYS?.trim();
export const retentionDays = retention && /^\d{1,5}$/.test(retention) && Number(retention) > 0 ? Number(retention) : undefined;
export const contactEmail = confirmedEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? company.email;
export const officePhone = normalizePhone(process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "") ?? normalizePhone(company.phones[0]);
export const secondaryPhone = normalizePhone(process.env.NEXT_PUBLIC_CONTACT_PHONE_SECONDARY?.trim() ?? "") ?? normalizePhone(company.phones[1]);
export const officeAddress = process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() || company.address;
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
export const whatsappPhone = whatsappNumber && normalizePhone(whatsappNumber.startsWith("+") ? whatsappNumber : `+${whatsappNumber}`);

export function enquirySettings() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const sender = confirmedEmail(process.env.ENQUIRY_FROM_EMAIL);
  const recipient = confirmedEmail(process.env.ENQUIRY_TO_EMAIL);
  if (!productionContext || !siteUrl || process.env.ENQUIRIES_ENABLED !== "true"
    || !siteKey || !secret || !apiKey || !sender || !recipient) return undefined;
  return { origin: siteUrl.origin, hostname: siteUrl.hostname, siteKey, secret, apiKey, sender, recipient };
}
