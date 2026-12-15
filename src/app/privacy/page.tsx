import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Cookie, FilePenLine, Layers3, Mail } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { Breadcrumbs, SubpageHero } from "@/components/subpage-hero";
import { contactEmail, officePhone, privacyEmail, retentionDays, secondaryPhone, whatsappPhone } from "@/lib/site-config";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata("/privacy", "How Info Lanka handles website enquiries and how to ask about your information.", "Privacy information", "/images/subpages/privacy-banner.webp");

const sections = [
  { id: "enquiry-information", title: "Information in your enquiry", icon: FilePenLine, body: "When the quotation form is available, it asks for your name, phone number, site location, service needs and message. Email is optional. Please leave confidential details out of the initial enquiry." },
  { id: "purpose", title: "Purpose of collection", icon: Layers3, body: "The information helps the team understand your requirements, follow up with you and discuss a possible service proposal." },
  { id: "service-providers", title: "Email and service providers", icon: Mail, body: "Cloudflare Workers hosts the website. When online enquiries are available, Cloudflare Turnstile checks for automated submissions and Resend delivers the enquiry to Info Lanka’s inbox. If you provide an email address, the team can reply directly to it." },
  { id: "retention", title: "Retention and requests", icon: CalendarDays, body: retentionDays ? `For website enquiries, Info Lanka’s retention period is ${retentionDays} ${retentionDays === 1 ? "day" : "days"}.` : "For questions about the information you have shared with Info Lanka, use a contact option listed on the website." },
  { id: "cookies", title: "Website tools and the map", icon: Cookie, body: "The contact page loads a map from OpenStreetMap. Your browser connects to OpenStreetMap to display it. When the form is available, your browser also connects to Cloudflare to load the verification widget." },
] as const;

export default function PrivacyPage() {
  const contactAvailable = privacyEmail || contactEmail || officePhone || secondaryPhone || whatsappPhone;
  return (
    <SiteFrame pageId="privacy">
      <SubpageHero image="/images/subpages/privacy-banner.webp" label="Your information" title="Privacy information" description="How website enquiries are handled." variant="privacy-hero" before={<Breadcrumbs path="/privacy" entries={[{ label: "Privacy" }]} />} />
      <div className="shell privacy-layout">
        <nav className="privacy-contents" aria-labelledby="privacy-contents-title">
          <h2 id="privacy-contents-title">Contents</h2>
          <ol>{sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
        </nav>
        <div className="privacy-article">
          {sections.map(({ id, title, icon: Icon, body }, index) => (
            <section id={id} aria-labelledby={`${id}-title`} className="privacy-topic" key={id}>
              <div className="privacy-icon"><Icon aria-hidden="true" /></div>
              <div><h2 id={`${id}-title`}>{index + 1}. {title}</h2><p>{body}</p></div>
            </section>
          ))}
          {contactAvailable && <aside className="privacy-question"><h2 className="accent-heading">Have a question?</h2>{privacyEmail
            ? <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>
            : <Link href="/#contact">Visit our contact section</Link>}</aside>}
          <Link className="button" href="/">Back to Home</Link>
        </div>
      </div>
    </SiteFrame>
  );
}
