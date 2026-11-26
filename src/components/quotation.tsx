import { enquirySettings } from "@/lib/site-config";
import { ContactForm } from "./home-interactions";

export function Quotation({ initialService = "" }: { initialService?: string }) {
  return <ContactForm initialService={initialService} siteKey={enquirySettings()?.siteKey} />;
}
