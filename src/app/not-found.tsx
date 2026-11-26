import Image from "next/image";
import Link from "next/link";
import { Route, Shield } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";

export default function NotFound() {
  return (
    <SiteFrame pageId="not-found">
      <section className="not-found-page" aria-labelledby="not-found-title">
        <Image className="not-found-image" src="/images/subpages/office-exterior.webp" alt="" fill sizes="100vw" />
        <div className="shell not-found-inner">
          <div className="not-found-shield" aria-hidden="true"><Shield /><Route /></div>
          <p className="not-found-code">404</p>
          <h1 id="not-found-title">This page is off duty.</h1>
          <p className="not-found-description">The page may have moved, or the link may be incorrect.</p>
          <div className="not-found-actions"><Link className="button" href="/">Back to Home</Link><Link className="button button-outline" href="/#contact">Contact Us</Link></div>
          <p className="not-found-explore">Looking for protection? <Link href="/services">Explore our services.</Link></p>
        </div>
      </section>
    </SiteFrame>
  );
}
