import type { Metadata } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { companyName } from "@/content/home";
import { publicIndexing } from "@/lib/site-config";
import { siteDescription } from "@/lib/site-metadata";
import "./site-layout.css";
import "./subpages.css";
import "./motion.css";
import "./site-sections.css";
import "./home-feature.css";
import "./company-profile.css";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: companyName, template: `%s | ${companyName}` },
  description: siteDescription,
  robots: { index: publicIndexing, follow: publicIndexing },
  icons: { apple: "/images/brand/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
