import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, Construction, FileText, House, LockKeyhole, Quote, ShieldCheck, Store, Users, Warehouse } from "lucide-react";
import { WhatsApp } from "@/components/home-interactions";
import { Quotation } from "@/components/quotation";
import { SiteFrame } from "@/components/site-frame";
import { Breadcrumbs, SubpageHero } from "@/components/subpage-hero";
import { services, testimonials } from "@/content/home";
import { getService, surroundings } from "@/content/service-details";
import { showDemoContent, whatsappPhone } from "@/lib/site-config";
import { pageMetadata } from "@/lib/site-metadata";

const benefitIcons = [LockKeyhole, Users, ShieldCheck, FileText];
const settingIcons = {
  offices: Building2, warehouses: Warehouse, apartments: Building2,
  retail: Store, construction: Construction, residences: House,
};

const steps = [
  ["Enquire", "Give us a short overview of the support you need."],
  ["Discuss your needs", "Share key details about your site and priorities."],
  ["Review a proposal", "Review the suggested scope and ask about any details."],
  ["Agree the service", "Confirm the scope, timing and next steps."],
] as const;

export function servicePage(id: (typeof services)[number]["id"]) {
  const service = getService(id);
  if (!service) throw new Error(`Unknown service configured for ${id}`);
  const metadata = pageMetadata(`/services/${id}`, service.searchDescription, service.searchTitle, service.banner || `/images/home/${id}.webp`);

  return { metadata, Page: function ServicePage() { return <ServiceDetail service={service} />; } };
}

function ServiceDetail({ service }: { service: NonNullable<ReturnType<typeof getService>> }) {

  const serviceImage = `/images/home/${service.id}.webp`;
  const guarding = service.id === "static-guarding";
  const example = testimonials[0];
  const quoteHref = `#quotation-${service.id}`;

  return (
    <SiteFrame active="services" pageId={service.id} quotationHref={quoteHref}>
      <div className="breadcrumb-band"><div className="shell"><Breadcrumbs path={`/services/${service.id}`} entries={[{ label: "Services", href: "/services" }, { label: service.name }]} /></div></div>
      <SubpageHero image={service.banner || serviceImage} label="Service overview" title={`${guarding ? "Static guarding" : service.name}.`} accent={service.headline} description={guarding ? "A visible security presence tailored to your premises." : service.description} variant={guarding ? "guarding-hero" : "service-option-hero"}>
        <div className="hero-actions">
          <a className="button" href={quoteHref}>Request a Quotation <ArrowRight aria-hidden="true" /></a>
          <Link className="button button-outline" href="/services">Explore services</Link>
        </div>
      </SubpageHero>
      <div className="shell service-detail-body">
        <section aria-labelledby="service-overview">
          <div className="sub-section-heading">
            <h2 id="service-overview">{service.overviewTitle}</h2>
            <p>{guarding ? "Discuss how fixed-site guarding can support access monitoring and day-to-day site routines." : service.detail}</p>
          </div>
          <ul className="benefit-grid">
            {service.benefits.map(([title, description], index) => {
              const Icon = benefitIcons[index];
              return <li key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>;
            })}
          </ul>
        </section>
        <section className="service-prep" aria-labelledby="service-preparation">
          <div className="service-prep-image"><Image src={service.supportingImage || serviceImage} alt="" fill sizes="(max-width: 740px) 96vw, 48vw" /></div>
          <div>
            <div className="sub-section-heading"><h2 id="service-preparation">{service.preparationTitle}</h2><p>Share these details so the team can discuss a scope suited to your requirements.</p></div>
            <ul className="prep-list">{service.preparation.map(([title, text]) => <li key={title}><span><Check aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
          </div>
        </section>
        <section aria-labelledby="service-environments">
          <div className="sub-section-heading"><h2 id="service-environments">{guarding ? "Suitable environments" : "Example environments"}</h2></div>
          <ul className="environment-grid">
            {service.settings.map((id) => {
              const Icon = settingIcons[id];
              return <li key={id}><Image src={`/images/subpages/${id}.webp`} alt="" fill sizes="(max-width: 520px) 45vw, (max-width: 850px) 30vw, 17vw" /><span><Icon aria-hidden="true" />{surroundings[id]}</span></li>;
            })}
          </ul>
        </section>
        <section aria-labelledby="service-steps">
          <div className="sub-section-heading"><h2 id="service-steps">A clear path to getting started.</h2></div>
          <ol className="service-steps">{steps.map(([title, text], index) => <li key={title}><span className="step-number" aria-hidden="true">{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div>{index < steps.length - 1 && <ArrowRight className="step-arrow" aria-hidden="true" />}</li>)}</ol>
        </section>
        {guarding && showDemoContent && <aside className="service-feedback" aria-label="Client feedback">
          <h2><Quote aria-hidden="true" />Client feedback</h2>
          <blockquote>“{example.quote}” <footer>{example.role}</footer></blockquote>
        </aside>}
      </div>
      <section className="contact-section service-contact">
        <div className="shell contact-inner">
          <div className="contact-copy">
            <h2 className="accent-heading">Tell us what needs protecting.</h2>
            <p>We serve clients across Sri Lanka. Share your location and requirements so we can discuss a suitable proposal.</p>
          </div>
          <Quotation initialService={service.id} />
        </div>
        <WhatsApp number={whatsappPhone || undefined} />
      </section>
    </SiteFrame>
  );
}
