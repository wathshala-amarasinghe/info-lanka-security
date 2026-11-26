import { Mail, Phone } from "lucide-react";
import { contactEmail, officePhone, secondaryPhone } from "@/lib/site-config";

export function ContactDetails() {
  const items = [
    { label: "Office phone", value: officePhone, type: "tel" },
    { label: "Mobile phone", value: secondaryPhone, type: "tel" },
    { label: "Email", value: contactEmail, type: "mailto" },
  ] as const;

  const visibleItems = items.filter(({ value }) => value);
  if (!visibleItems.length) return null;
  return (
    <ul className="contact-details" aria-label="Contact details">
      {visibleItems.map(({ label, value, type }) => {
        const Icon = type === "tel" ? Phone : Mail;
        return (
          <li key={label}>
            <Icon aria-hidden="true" />
            <div>
              <span className="contact-detail-label">{label}</span>
              <a href={`${type}:${value}`}>{value}</a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
