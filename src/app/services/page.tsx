import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/home";
import { serviceCapabilities } from "@/content/company";
import { ServiceCard } from "@/components/service-card";
import { SiteFrame } from "@/components/site-frame";
import { Breadcrumbs, SubpageHero } from "@/components/subpage-hero";
import { pageMetadata } from "@/lib/site-metadata";
import { enquirySiteKey } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata("/services", "Explore static guarding, commercial and residential security, investigations and security consultancy across all 25 districts of Sri Lanka.", "Security Services in Sri Lanka");

export default function ServicesPage() {
  return (
    <SiteFrame active="services" pageId="services">
      <div className="breadcrumb-band"><div className="shell"><Breadcrumbs path="/services" entries={[{ label: "Services" }]} /></div></div>
      <SubpageHero image="/images/home/hero.webp" label="Service options" title="Security services." accent="Fit to your site." description="Explore security services for your people, property and business across all 25 districts of Sri Lanka.">
        <div className="hero-actions"><Link className="button" href="/#quotation">{enquirySiteKey ? "Request a Quotation" : "Contact us"} <ArrowRight aria-hidden="true" /></Link></div>
      </SubpageHero>
      <section className="services-directory">
        <div className="shell">
          <div className="sub-section-heading"><h2>Explore our service options</h2><p>Choose a service to see what you can discuss with our team.</p></div>
          <div className="service-grid">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
          <section className="service-capabilities" id="capabilities" aria-labelledby="capabilities-title">
            <div className="sub-section-heading"><h2 id="capabilities-title">What our services cover</h2></div>
            <ul className="benefit-grid">
              {serviceCapabilities.map(({ title, description }) => (
                <li key={title}><div><h3>{title}</h3><p>{description}</p></div></li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </SiteFrame>
  );
}
