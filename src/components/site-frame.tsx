import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { company } from "@/content/company";
import { companyName, navigation, navigationHref } from "@/content/home";
import { showDemoContent } from "@/lib/site-config";
import { MobileNavigation, ServiceNavigation } from "./home-interactions";
import { SiteMotion } from "./site-motion";
import { ContactDetails } from "./contact-details";

function Brand() {
  return (
    <Link className="brand" href="/" aria-label={companyName}>
      <Image src={company.logo} alt="" width={58} height={58} className="brand-mark" unoptimized />
      <span className="brand-type"><strong>INFO LANKA</strong><small>SECURITY &amp; INVESTIGATION (PVT) LTD.</small></span>
    </Link>
  );
}

export function SiteFrame({ children, active, pageId = "home", quotationHref = "/#quotation" }: {
  children: ReactNode;
  active?: "home" | "services";
  pageId?: string;
  quotationHref?: string;
}) {
  const links = navigation.filter(([, id]) => showDemoContent || id !== "clients");
  const quotationLabel = "Get a Quotation";
  return (
    <SiteMotion>
      <a className="skip-link" href={`#main-${pageId}`}>Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(([label, id]) => id === "services" ? <ServiceNavigation key={id} active={active === id} /> : (
              <Link key={id} href={navigationHref(id)} aria-current={active === id ? "page" : undefined} className={active === id ? "nav-home" : undefined}>{label}</Link>
            ))}
          </nav>
          <Link className="button header-quote" href={quotationHref}>{quotationLabel}</Link>
          <MobileNavigation quotationHref={quotationHref} quotationLabel={quotationLabel} showClients={showDemoContent} />
        </div>
      </header>
      <main id={`main-${pageId}`} tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-content">
            <div className="footer-identity">
              <Brand />
              <p>Security support for your people, property and business.</p>
            </div>
            <nav className="footer-links" aria-label="Quick links">
              <h2>Explore</h2>
              <ul>{links.map(([label, id]) => <li key={id}><Link href={navigationHref(id)}>{label}</Link></li>)}</ul>
            </nav>
            <div className="footer-enquiries">
              <h2>Get in touch</h2>
              <p>Tell us about your security requirements.</p>
              <ContactDetails showAddress />
              <Link className="footer-action" href={quotationHref}>{quotationLabel} <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {companyName} All rights reserved.</p>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </SiteMotion>
  );
}
