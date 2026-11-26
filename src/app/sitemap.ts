import type { MetadataRoute } from "next";
import { publicIndexing, siteUrl } from "@/lib/site-config";
import { publicPages } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicIndexing || !siteUrl) return [];
  return publicPages.map((path) => ({ url: new URL(path, siteUrl).href }));
}
