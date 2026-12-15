import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Shield, ShieldCheck, Target } from "lucide-react";
import { company, companyPurpose } from "@/content/company";
import { clients, gallery, services, testimonials } from "@/content/home";
import { Carousel, Finder, QuotationSelectionProvider, WhatsApp } from "@/components/home-interactions";
import { ServiceCard } from "@/components/service-card";
import { SiteFrame } from "@/components/site-frame";
import { LocationMap } from "@/components/location-map";
import { ContactDetails } from "@/components/contact-details";
import { Quotation } from "@/components/quotation";
import { HomeStructuredData } from "@/components/structured-data";
import { showDemoContent, whatsappPhone } from "@/lib/site-config";
import { pageMetadata, siteDescription } from "@/lib/site-metadata";

export const metadata = pageMetadata("/", siteDescription, "Security Company in Sri Lanka");

const purposeCards = [
  { title: "Vision", icon: Eye, description: companyPurpose.vision },
  { title: "Mission", icon: ShieldCheck, description: companyPurpose.mission },
  { title: "Goal", icon: Target, description: companyPurpose.goal },
];

function SectionTitle({ label, title }: { label: string; title: string }) {
  return <div className="section-title"><p className="eyebrow">{label}</p><h2>{title}</h2></div>;
}

export default function Home() {
  return (
    <SiteFrame active="home" quotationHref="#quotation">
      <HomeStructuredData />
      <QuotationSelectionProvider>
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-image" src="/images/home/hero.webp" alt="" fill sizes="100vw" preload />
          <div className="hero-shade" />
          <div className="shell hero-inner">
            <div className="hero-symbol"><Shield aria-hidden="true" /><span>Security &amp; investigation</span></div>
            <h1 id="hero-title">{company.motto[0]}<br /><span>{company.motto[1]}</span></h1>
            <p>Security guarding, investigations and consultancy<br className="hero-break" /> from our office in Veyangoda, Sri Lanka.</p>
            <div className="hero-actions">
              <a className="button" href="#quotation">Get a Quotation <ArrowRight aria-hidden="true" /></a>
              <a className="button button-outline" href="#services">Explore Services <ArrowRight /></a>
            </div>
          </div>
        </section>
        <section id="services" className="services-section">
          <div className="shell">
            <Finder />
            <SectionTitle label="Service options" title="Protection shaped around your needs." />
            <div className="service-grid">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="shell about-inner">
            <figure className="about-image"><Image src="/images/home/team.webp" alt="A uniformed security team during an outdoor briefing" fill sizes="(max-width: 720px) 95vw, 48vw" /></figure>
            <div className="about-copy">
              <SectionTitle label="About Info Lanka" title="On-site guarding and safety services" />
              <p>{company.name} is a full-service security and safety provider based in {company.locality}. Our approach to on-site guarding and consulting draws on the field experience of company owner {company.owner}.</p>
              <dl className="company-facts">
                <div><dt>Established</dt><dd><time dateTime={company.established.date}>{company.established.display}</time></dd></div>
                <div><dt>Company owner</dt><dd>{company.owner}</dd></div>
              </dl>
              <h3 className="team-training-title">Personnel training</h3>
              <p>Our security personnel are trained in health and safety, fire safety, emergency procedures, patrolling, conflict management, communication and customer care.</p>
              <div className="about-actions">
                <Link className="learn" href="/services#capabilities">See our full range of services <ArrowRight aria-hidden="true" /></Link>
                <a className="learn" href="#quotation">Request a Security Consultation <ArrowRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="shell company-purpose">
            <h2>Our vision, mission and goal</h2>
            <div className="company-purpose-grid">
              {purposeCards.map(({ title, icon: Icon, description }) => (
                <article className="company-purpose-card" key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        {showDemoContent && <section id="clients" className="partner-section" aria-labelledby="client-title">
          <div className="shell partner-showcase">
            <div className="section-title partner-heading">
              <h2 id="client-title">Clients & Partners</h2>
            </div>
            <div className="partner-marquee" role="group" aria-label="Partner logos" tabIndex={0}>
              <div className="partner-track">
                {[false, true].map((duplicate) => (
                  <ul className={duplicate ? "partner-row partner-repeat" : "partner-row"} aria-hidden={duplicate || undefined} key={String(duplicate)}>
                    {clients.map(({ name, image, width, height }) => <li className="partner-logo" key={name}><Image src={image} alt={duplicate ? "" : name} width={width} height={height} unoptimized /></li>)}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>}
        <section id="gallery" className="gallery-section" aria-labelledby="gallery-title">
          <div className="shell">
            <div className="section-title">
              <p className="eyebrow">Gallery</p>
              <h2 id="gallery-title">Security in action</h2>
            </div>
            <div className="gallery-grid">
              {gallery.map((item, index) => {
                const wide = index === 0 || index === gallery.length - 1;
                return (
                  <figure className={wide ? "gallery-card gallery-card-wide" : "gallery-card"} key={item.title}>
                    <div className="gallery-image">
                      <Image src={item.image} alt={item.alt} fill sizes={wide
                        ? "(max-width: 640px) 92vw, (max-width: 900px) 45vw, (max-width: 1360px) 53vw, 716px"
                        : "(max-width: 640px) 92vw, (max-width: 900px) 45vw, (max-width: 1360px) 38vw, 506px"} />
                    </div>
                    <figcaption>{item.title}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
        {showDemoContent && <section className="feedback-section" aria-label="Client feedback">
          <div className="shell">
            <SectionTitle label="Testimonials" title="What clients say" />
            <Carousel label="Testimonials">
              {testimonials.map((item) => <div className="quote-card" key={item.name}>
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>{item.quote}</blockquote>
                <div className="quote-person"><span className="initials" aria-hidden="true">{item.initials}</span><div><strong>{item.name}</strong><small>{item.role}</small></div></div>
              </div>)}
            </Carousel>
          </div>
        </section>}
        <section id="contact" className="contact-section home-contact" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <div className="contact-copy">
              <p className="eyebrow">Get in touch</p>
              <h2 id="contact-title">Let’s discuss your security needs.</h2>
              <p>Share your requirements so our team can discuss a suitable proposal with you.</p>
              <ContactDetails />
              <LocationMap />
            </div>
            <Quotation />
          </div>
          <WhatsApp number={whatsappPhone || undefined} />
        </section>
      </QuotationSelectionProvider>
    </SiteFrame>
  );
}
