import type { MetadataRoute } from "next";
import { publicIndexing, siteUrl } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: publicIndexing && siteUrl ? new URL("/sitemap.xml", siteUrl).href : undefined,
  };
}
