import Image from "next/image";
import Link from "next/link";
import { useId, type ReactNode } from "react";
import { publicIndexing, siteUrl } from "@/lib/site-config";
import { JsonLd } from "./structured-data";

export function Breadcrumbs({ entries, path }: { entries: readonly { label: string; href?: string }[]; path: string }) {
  const trail = [{ label: "Home", href: "/" }, ...entries];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>{trail.map(({ label, href }) => (
        <li key={label}>{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
      ))}</ol>
      {publicIndexing && siteUrl && <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ label, href }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: label,
          item: new URL(href ?? path, siteUrl).href,
        })),
      }} />}
    </nav>
  );
}

export function SubpageHero({ image, label, title, accent, description, before, children, variant }: {
  image: string;
  label: string;
  title: string;
  accent?: string;
  description: string;
  before?: ReactNode;
  children?: ReactNode;
  variant?: string;
}) {
  const headingId = useId();
  return (
    <section className={`sub-hero ${variant || ""}`} aria-labelledby={headingId}>
      <div className="sub-hero-media"><Image className="sub-hero-image" src={image} alt="" fill sizes={variant === "service-option-hero" ? "(min-width: 741px) 49vw, 100vw" : "100vw"} preload /></div>
      <div className="shell sub-hero-inner">
        {before}
        <p className="eyebrow">{label}</p>
        <h1 id={headingId}>{title}{accent && <>{" "}<span>{accent}</span></>}</h1>
        <p className="sub-hero-description">{description}</p>
        {children}
      </div>
    </section>
  );
}
