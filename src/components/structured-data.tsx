import { company } from "@/content/company";
import { contactEmail, officeAddress, officePhone, publicIndexing, siteUrl } from "@/lib/site-config";
import { siteBrand, siteDescription } from "@/lib/site-metadata";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function HomeStructuredData() {
  if (!publicIndexing || !siteUrl) return null;

  const url = siteUrl.href;
  const businessId = `${url}#business`;

  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: siteBrand,
        publisher: { "@id": businessId },
      },
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        url,
        name: siteBrand,
        legalName: company.name,
        description: siteDescription,
        logo: new URL(company.logo, siteUrl).href,
        telephone: officePhone,
        email: contactEmail,
        foundingDate: company.established.date,
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        address: {
          "@type": "PostalAddress",
          streetAddress: officeAddress,
          addressLocality: "Veyangoda",
          addressCountry: "LK",
        },
      },
    ],
  }} />;
}
