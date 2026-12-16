import type { Metadata } from "next";
import { companyName, services } from "@/content/home";
import { publicIndexing, siteUrl } from "./site-config";

export const siteBrand = "Info Lanka Security";
export const siteDescription = "Based in Veyangoda, Info Lanka Security provides on-site guarding, investigations and security consultancy across all 25 districts of Sri Lanka.";
export const publicPages = ["/", "/services", ...services.map(({ id }) => `/services/${id}`), "/privacy"];
export const notFoundMetadata: Metadata = {
  title: { absolute: `Page not found | ${companyName}` },
  description: "This page could not be found. Visit Info Lanka’s homepage or browse security services.",
  robots: { index: false, follow: false },
};

export function pageMetadata(path: string, description: string, pageTitle: string, image = "/images/home/hero.webp"): Metadata {
  const title = `${pageTitle} | Info Lanka`;
  const canonical = publicIndexing && siteUrl ? new URL(path, siteUrl) : undefined;
  const socialImage = canonical && new URL(image, canonical);
  const social = socialImage ? { openGraph: { title, description, url: canonical, siteName: siteBrand, locale: "en_LK", type: "website" as const, images: [socialImage] },
    twitter: { card: "summary_large_image" as const, title, description, images: [socialImage] } } : {};
  return { title: { absolute: title }, description, alternates: canonical ? { canonical } : undefined, ...social };
}
