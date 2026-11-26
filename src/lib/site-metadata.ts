import type { Metadata } from "next";
import { companyName, services } from "@/content/home";
import { publicIndexing, siteUrl } from "./site-config";

export const siteDescription = "Security and investigation services in Sri Lanka. Explore Info Lanka’s services and discuss protection for your people, property and business.";
export const publicPages = ["/", "/services", ...services.map(({ id }) => `/services/${id}`), "/privacy"];
export const notFoundMetadata: Metadata = {
  title: { absolute: `Page not found | ${companyName}` },
  description: "This page could not be found. Visit Info Lanka’s homepage or browse security services.",
  robots: { index: false, follow: false },
};

export function pageMetadata(path: string, description: string, title = companyName, image = "/images/home/hero.webp"): Metadata {
  const canonical = publicIndexing && siteUrl ? new URL(path, siteUrl) : undefined;
  const socialImage = canonical && new URL(image, canonical);
  const social = socialImage ? { openGraph: { title, description, url: canonical, siteName: companyName, locale: "en_LK", type: "website" as const, images: [socialImage] },
    twitter: { card: "summary_large_image" as const, title, description, images: [socialImage] } } : {};
  return { title, description, alternates: canonical ? { canonical } : undefined, ...social };
}
