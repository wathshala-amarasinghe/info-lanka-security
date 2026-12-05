import { company } from "./company.ts";

export const logo = "/images/brand/info-lanka-security-Logo.jpeg";
export const companyName = company.name;

export const navigation = [
  ["Home", "home"], ["Services", "services"], ["About", "about"],
  ["Clients", "clients"], ["Gallery", "gallery"], ["Contact", "contact"],
] as const;

export function navigationHref(id: (typeof navigation)[number][1]) {
  if (id === "home") return "/";
  if (id === "services") return "/services";
  return `/#${id}`;
}

export const services = [
  { id: "static-guarding", name: "Static Guarding", description: "Trained security personnel for consistent, dependable site protection.", detail: "Discuss fixed-site coverage, visitor reception and the hours your premises need support." },
  { id: "commercial-security", name: "Commercial Security", description: "Security support for offices, business premises and commercial facilities.", detail: "Tell us about your building, access points, operating hours and visitor requirements." },
  { id: "residential-security", name: "Residential Security", description: "Security support for residences and private properties.", detail: "Discuss security requirements for a private home, apartment complex or residential development." },
  { id: "investigation", name: "Investigation", description: "Discreet investigation support for business and personal needs.", detail: "Describe the general nature of your enquiry. Share sensitive details only through an agreed contact channel." },
  { id: "security-consultancy", name: "Security Consultancy", description: "Practical advice and security planning tailored to your environment.", detail: "Share the goals of your review and the type of premises for which you need advice." },
  { id: "special-assignments", name: "Special Assignments", description: "Custom security support for specific requirements.", detail: "Tell us the location, timing and scope of your assignment so the team can discuss your requirements." },
] as const;

export const gallery = [
  { title: "Reception security", image: "/images/home/gallery-reception.webp", alt: "Illustration of a uniformed officer at an office reception desk" },
  { title: "Personnel briefing", image: "/images/home/gallery-briefing.webp", alt: "Illustration of a supervisor briefing uniformed staff outside" },
  { title: "Site observation", image: "/images/home/gallery-observation.webp", alt: "Illustration of a uniformed officer observing a construction site" },
  { title: "Team coordination", image: "/images/home/team.webp", alt: "Illustration of a supervisor speaking to a line of uniformed officers" },
] as const;

export const clients = [
  { name: "Harborline", image: "/images/clients/harborline.svg", width: 130, height: 32 },
  { name: "Avenrock", image: "/images/clients/avenrock.svg", width: 130, height: 32 },
  { name: "Palmcrest", image: "/images/clients/palmcrest.svg", width: 130, height: 32 },
  { name: "Northquay", image: "/images/clients/northquay.svg", width: 130, height: 32 },
  { name: "Bayridge", image: "/images/clients/bayridge.svg", width: 150, height: 34 },
  { name: "Cedarstone", image: "/images/clients/cedarstone.svg", width: 150, height: 34 },
  { name: "Silverport", image: "/images/clients/silverport.svg", width: 150, height: 34 },
  { name: "Eastvale", image: "/images/clients/eastvale.svg", width: 150, height: 34 },
] as const;

export const testimonials = [
  { quote: "The handover was smooth and we always knew who to contact.", name: "N. Fernando", initials: "NF", role: "Facilities manager" },
  { quote: "The team understood the rhythm of our site from the first briefing.", name: "D. Perera", initials: "DP", role: "Site coordinator" },
  { quote: "Visitor arrivals felt more organised during our busiest hours.", name: "S. Silva", initials: "SS", role: "Building manager" },
  { quote: "Their updates gave our team a clearer picture of each shift.", name: "A. Jayasinghe", initials: "AJ", role: "Operations manager" },
] as const;
