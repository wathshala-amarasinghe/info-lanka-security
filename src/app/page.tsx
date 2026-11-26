import Image from "next/image";
import { ArrowRight, Layers3, MessageCircleMore, Shield, UserRound } from "lucide-react";
import { clients, companyName, gallery, services, testimonials } from "@/content/home";
import { Carousel, Finder, WhatsApp } from "@/components/home-interactions";
import { ServiceCard } from "@/components/service-card";
import { SiteFrame } from "@/components/site-frame";
import { LocationMap } from "@/components/location-map";
import { ContactDetails } from "@/components/contact-details";
import { Quotation } from "@/components/quotation";
import { showDemoContent, whatsappPhone } from "@/lib/site-config";
import { pageMetadata, siteDescription } from "@/lib/site-metadata";

export const metadata = { ...pageMetadata("/", siteDescription), title: { absolute: companyName } };

function SectionTitle({ label, title }: { label: string; title: string }) {
  return <div className="section-title"><p className="eyebrow">{label}</p><h2>{title}</h2></div>;
}

export default function Home() {
  return (
    <SiteFrame active="home" quotationHref="#quotation">
        <section className="hero" aria-labelledby="hero-title">
          <Image className="hero-image" src="/images/home/hero.webp" alt="" fill sizes="100vw" preload />
          <div className="hero-shade" />
          <div className="shell hero-inner">
            <div className="hero-symbol"><Shield aria-hidden="true" /><span>Security &amp; investigation</span></div>
            <h1 id="hero-title">Your safety.<br /><span>Our priority.</span></h1>
            <p>Security solutions for your people,<br className="hero-break" /> property and business.</p>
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
              <SectionTitle label="About Info Lanka" title="Security starts with knowing your site." />
              <p>Info Lanka Security &amp; Investigation (Pvt) Ltd. provides guarding, investigation and security consultancy for businesses and private clients. We start by discussing who uses your premises, when they need access and what risks your team needs to manage.</p>
              <ul className="principles">
                <li><Layers3 aria-hidden="true" /><div><h3>Site assessment</h3><p>Identify access points, operating hours and areas that need closer attention.</p></div></li>
                <li><UserRound aria-hidden="true" /><div><h3>Defined responsibilities</h3><p>Agree on visitor checks, patrol priorities and who handles each task.</p></div></li>
                <li><MessageCircleMore aria-hidden="true" /><div><h3>Clear incident reporting</h3><p>Set expectations for recording incidents and notifying the right people.</p></div></li>
              </ul>
              <a className="learn about-link" href="#quotation">Request a Security Consultation <ArrowRight aria-hidden="true" /></a>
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
                    {clients.map(({ name, image }) => <li className="partner-logo" key={name}><Image src={image} alt={duplicate ? "" : name} width={150} height={34} unoptimized /></li>)}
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
    </SiteFrame>
  );
}
